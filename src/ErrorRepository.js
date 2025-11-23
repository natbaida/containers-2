export default class ErrorRepository {
  constructor() {
    this.errors = new Map([
      [1, 'Invalid user'],
      [2, 'Connection failed'],
      [3, 'Access denied'],
    ]);
  }

  translate(code) {
    if (this.errors.has(code)) {
      return this.errors.get(code);
    }
    return 'Unknown error';
  }
}