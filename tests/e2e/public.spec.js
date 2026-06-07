import { expect, test } from '@playwright/test';

async function activateDemoUser(page) {
  await page.request.patch('/api/users/u-1/status', { data: { status: 'active' } });
}

test('home page shows landing value and CTA', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Contacta con tu comunidad/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Explorar productos/i })).toBeVisible();
});

test('visitor creates a publication', async ({ page }) => {
  await activateDemoUser(page);
  await page.goto('/login');
  await page.getByRole('button', { name: 'Iniciar sesion' }).click();
  await page.waitForURL('**/dashboard/publicaciones');
  await page.goto('/publicar');
  await page.getByLabel('Nombre').fill('Servicio de tutorias');
  await page.getByLabel('Tipo').selectOption('Servicio');
  await page.getByLabel('Correo').fill('tutorias@test.com');
  await page.getByLabel('Telefono').fill('3005556677');
  await page.getByLabel('Categoria').fill('Educacion');
  await page.getByLabel('Descripcion').fill('Tutorias academicas para estudiantes de la comunidad.');
  await page.getByRole('button', { name: 'Crear publicacion' }).click();
  await expect(page.getByText(/Publicacion creada/i)).toBeVisible();
});

test('user can open report download screen', async ({ page }) => {
  await activateDemoUser(page);
  await page.goto('/login');
  await page.getByRole('button', { name: 'Iniciar sesion' }).click();
  await page.waitForURL('**/dashboard/publicaciones');
  await page.goto('/dashboard/reportes');
  await page.getByRole('link', { name: 'Generar' }).first().click();
  await expect(page.getByText(/Reporte generado/i)).toBeVisible();
  await expect(page.getByText(/Detalle del mes/i)).toBeVisible();
});

test('inactive user cannot access the dashboard', async ({ page }) => {
  await page.request.patch('/api/users/u-1/status', { data: { status: 'inactive' } });
  await page.goto('/login');
  await page.getByRole('button', { name: 'Iniciar sesion' }).click();
  await expect(page.getByText(/usuario inactivo|Credenciales invalidas/i)).toBeVisible();
  await expect(page).not.toHaveURL(/dashboard\/publicaciones/);
  await activateDemoUser(page);
});
