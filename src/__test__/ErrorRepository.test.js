import ErrorRepository from '../ErrorRepository.js';

describe('ErrorRepository', () => {
  test('should return correct error message for existing code', () => {
    const repo = new ErrorRepository();
    expect(repo.translate(1)).toBe('Invalid user');
    expect(repo.translate(2)).toBe('Connection failed');
    expect(repo.translate(3)).toBe('Access denied');
  });

  test('should return "Unknown error" for non-existing code', () => {
    const repo = new ErrorRepository();
    expect(repo.translate(999)).toBe('Unknown error');
  });

  test('should store errors in Map', () => {
    const repo = new ErrorRepository();
    expect(repo.errors instanceof Map).toBe(true);
  });
});