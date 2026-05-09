import ErrorRepository from '../ErrorRepository';

describe('ErrorRepository class tests', () => {
    let repo;

    beforeEach(() => {
        repo = new ErrorRepository();
    });

    test('should return correct error description for existing code', () => {
        expect(repo.translate(404)).toBe('Not Found');
        expect(repo.translate(500)).toBe('Internal Server Error');
    });

    test('should return "Unknown error" for non-existing code', () => {
        expect(repo.translate(403)).toBe('Unknown error');
        expect(repo.translate(999)).toBe('Unknown error');
    });
});