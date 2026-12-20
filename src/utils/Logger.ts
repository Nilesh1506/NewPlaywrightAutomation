export class Logger {
  private static stamp(): string {
    return new Date().toISOString();
  }
  static info(message: string): void {
    console.log(`[${this.stamp()}] [INFO] ${message}`);
  }
  static warn(message: string): void {
    console.warn(`[${this.stamp()}] [WARN] ${message}`);
  }
  static error(message: string): void {
    console.error(`[${this.stamp()}] [ERROR] ${message}`);
  }
}
