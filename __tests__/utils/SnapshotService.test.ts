import { SnapshotService } from '../../src/utils/SnapshotService';

describe('SnapshotService', () => {
  describe('canonicalize', () => {
    it('should sort object keys alphabetically', () => {
      const data = { z: 1, a: 2, m: 3 };
      const result = SnapshotService.canonicalize(data);
      expect(result).toBe('{"a":2,"m":3,"z":1}');
    });

    it('should handle nested objects', () => {
      const data = { z: { b: 1, a: 2 }, a: 1 };
      const result = SnapshotService.canonicalize(data);
      expect(result).toBe('{"a":1,"z":{"a":2,"b":1}}');
    });

    it('should handle empty object', () => {
      const data = {};
      const result = SnapshotService.canonicalize(data);
      expect(result).toBe('{}');
    });

    it('should handle single key object', () => {
      const data = { z: 1 };
      const result = SnapshotService.canonicalize(data);
      expect(result).toBe('{"z":1}');
    });

    it('should produce same hash for same data regardless of key order', () => {
      const data1 = { name: 'Alice', age: 30 };
      const data2 = { age: 30, name: 'Alice' };
      expect(SnapshotService.canonicalize(data1)).toBe(SnapshotService.canonicalize(data2));
    });
  });

  describe('prepareData', () => {
    it('should canonicalize JSON type', () => {
      const data = '{"z":1,"a":2}';
      const result = SnapshotService.prepareData(data, 'json');
      expect(result).toBe('{"a":2,"z":1}');
    });

    it('should return original data for non-JSON type', () => {
      const data = 'Hello World';
      const result = SnapshotService.prepareData(data, 'pdf');
      expect(result).toBe('Hello World');
    });

    it('should return original for invalid JSON', () => {
      const data = 'not valid json';
      const result = SnapshotService.prepareData(data, 'json');
      expect(result).toBe('not valid json');
    });
  });

  describe('toBuffer', () => {
    it('should convert string to UTF-8 buffer', () => {
      const result = SnapshotService.toBuffer('Hello');
      expect(result.toString('utf-8')).toBe('Hello');
    });

    it('should decode base64 string', () => {
      const base64 = Buffer.from('Hello').toString('base64');
      const result = SnapshotService.toBuffer(base64);
      expect(result.toString('utf-8')).toBe('Hello');
    });
  });
});
