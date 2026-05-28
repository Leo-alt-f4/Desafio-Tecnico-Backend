/*
  Para rodar:
  npx playwright test --headed
*/

const { test, expect } = require("@playwright/test"); 
const API_URL = "http://localhost:3000";

test.describe("Testes de Integração da API", () => { 

  test("Endpoint de health | Deve retornar status 200 e ok", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');
    
    if (isHeaded) { await page.goto(`${API_URL}/health`) };
    const response = await request.get(`${API_URL}/health`);
    expect(response.ok()).toBeTruthy();

    if (isHeaded) { await page.waitForTimeout(5000) }

    const body = await response.json();
    expect(body.status).toBe("ok");
    expect(body.time).toBeDefined();
  });

  test("Listagem geral | Deve listar licenças e conter o percentualUso", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');
   
    if (isHeaded) { await page.goto(`${API_URL}/licencas`) };
    const response = await request.get(`${API_URL}/licencas`);
    expect(response.ok()).toBeTruthy();

    if (isHeaded) { await page.waitForTimeout(5000) }
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    
    if (body.length > 0) {
      expect(body[0].percentualUso).toBeDefined();
      expect(typeof body[0].percentualUso).toBe("number");
    }
  });

  test("Teste de Alto Uso", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');
    
    if (isHeaded) { await page.goto(`${API_URL}/licencas/alto-uso`) };
    const response = await request.get(`${API_URL}/licencas/alto-uso`);
    expect(response.ok()).toBeTruthy();

    if (isHeaded) { await page.waitForTimeout(5000) }
    
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);

    body.forEach(licenca => {
      expect(licenca.percentualUso).toBeGreaterThan(90);
    });
  });

  test("teste de Vencimento | Sucesso e Erro", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');

    if (isHeaded) { await page.goto(`${API_URL}/licencas/vencendo?dias=30`) };
    const response = await request.get(`${API_URL}/licencas/vencendo?dias=30`);
    expect(response.ok()).toBeTruthy();

    if (isHeaded) { await page.waitForTimeout(5000) }

    const erro = await request.get(`${API_URL}/licencas/vencendo?dias=-5`);
    expect(erro.status()).toBe(400);
    
    const bodyErro = await erro.json();
    expect(bodyErro.erro).toBe("O sistema de dias deve ser um numero inteiro positivo");
  });

  test("Busca por ID | Deve trazer a licença específica com percentualUso", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');
    const idExistente = 1;
  
    if (isHeaded) { await page.goto(`${API_URL}/licencas/${idExistente}`) };
    await page.goto(`${API_URL}/licencas/${idExistente}`);
    const response = await request.get(`${API_URL}/licencas/${idExistente}`);
    expect(response.ok()).toBeTruthy();

    if (isHeaded) { await page.waitForTimeout(5000) };

    if (response.status() === 200) {
      const body = await response.json();
      expect(body.id).toBe(idExistente);
      expect(body.percentualUso).toBeDefined();
      expect(typeof body.percentualUso).toBe("number");
    } else {
      expect(response.status()).toBe(404);
    }
  });

  test("Teste do resumo", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');

    if (isHeaded) { await page.goto(`${API_URL}/resumo`) };
    const response = await request.get(`${API_URL}/resumo`);
    expect(response.ok()).toBeTruthy();

    if (isHeaded) { await page.waitForTimeout(5000) }

    const body = await response.json();
    expect(body.totalLicencas).toBeDefined();
    expect(body.porStatus).toBeDefined();
    expect(body.percentualPorStatus).toBeDefined();
    expect(typeof body.receitaMensalAtiva).toBe("number");
  });

  test("Rota inexistente", async ({ request, page }, teste) => {
    const isHeaded = teste.config.projects.some(p => p.use?.headless === false) || process.argv.includes('--headed');

    if (isHeaded) { await page.goto(`${API_URL}/rota-inexistente`) };
    const response = await request.get(`${API_URL}/rota-inexistente`);
    expect(response.status()).toBe(404);

    if (isHeaded) { await page.waitForTimeout(5000) }

    const body = await response.json();
    expect(body).toEqual({ erro: "Rota nao encontrada" });
  });
});