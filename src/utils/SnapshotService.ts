export class SnapshotService {
  static canonicalize<T extends Record<string, unknown>>(data: T): string {
    const ordered: Record<string, unknown> = {};
    Object.keys(data).sort().forEach(key => {
      const value = data[key];
      if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        ordered[key] = JSON.parse(this.canonicalize(value as Record<string, unknown>));
      } else {
        ordered[key] = value;
      }
    });
    return JSON.stringify(ordered);
  }

  static prepareData(data: string, type: string): string {
    if (type === 'json') {
      try {
        const parsed = JSON.parse(data);
        return this.canonicalize(parsed);
      } catch {
        return data;
      }
    }
    return data;
  }

  static toBuffer(data: string): Buffer {
    if (data.length >= 4) {
      try {
        const decoded = Buffer.from(data, 'base64');
        if (decoded.toString('base64') === data) {
          return decoded;
        }
      } catch {
        return Buffer.from(data, 'utf-8');
      }
    }
    return Buffer.from(data, 'utf-8');
  }
}
