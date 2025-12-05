

declare module "api/api" {
  export function getDashboard(month: number, year: number): Promise<any>;
  export function getInventory(): Promise<any[]>;
  export function getImportData(): Promise<any[]>;
  export function getExportData(): Promise<any[]>;
}
