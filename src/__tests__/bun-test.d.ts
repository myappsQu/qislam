declare module "bun:test" {
  export function describe(name: string, fn: () => void | Promise<void>): void;
  export function it(name: string, fn: () => void | Promise<void>): void;
  export function test(name: string, fn: () => void | Promise<void>): void;
  export function beforeEach(fn: () => void | Promise<void>): void;
  export function afterEach(fn: () => void | Promise<void>): void;
  export function beforeAll(fn: () => void | Promise<void>): void;
  export function afterAll(fn: () => void | Promise<void>): void;

  export interface MockFn<TArgs extends unknown[] = unknown[], TReturn = unknown> {
    (...args: TArgs): TReturn;
    mock: {
      calls: TArgs[];
      results: Array<{ type: "return" | "throw"; value: unknown }>;
    };
    mockClear(): void;
    mockReset(): void;
    mockRestore(): void;
    mockImplementation(fn: (...args: TArgs) => TReturn): this;
    mockReturnValue(value: TReturn): this;
    mockResolvedValue(value: Awaited<TReturn>): this;
    mockRejectedValue(reason?: unknown): this;
  }

  export function mock<TArgs extends unknown[] = unknown[], TReturn = unknown>(
    fn?: (...args: TArgs) => TReturn
  ): MockFn<TArgs, TReturn>;

  export namespace mock {
    export function module(
      specifier: string,
      factory: () => Record<string, unknown>
    ): void;
  }

  export function spyOn<T extends object, K extends keyof T>(
    obj: T,
    method: K
  ): MockFn;

  export interface Matchers<T = unknown> {
    toBe(expected: T): void;
    toEqual(expected: unknown): void;
    toStrictEqual(expected: unknown): void;
    toBeNull(): void;
    toBeUndefined(): void;
    toBeDefined(): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toBeGreaterThan(expected: number): void;
    toBeGreaterThanOrEqual(expected: number): void;
    toBeLessThan(expected: number): void;
    toBeLessThanOrEqual(expected: number): void;
    toBeCloseTo(expected: number, numDigits?: number): void;
    toContain(expected: unknown): void;
    toHaveLength(expected: number): void;
    toMatch(expected: string | RegExp): void;
    toThrow(expected?: string | RegExp | Error): void;
    toHaveBeenCalled(): void;
    toHaveBeenCalledTimes(expected: number): void;
    toHaveBeenCalledWith(...args: unknown[]): void;
    rejects: Matchers<Promise<unknown>> & {
      toThrow(expected?: string | RegExp | Error): Promise<void>;
    };
    resolves: Matchers<Promise<unknown>>;
    not: Matchers<T>;
  }

  export function expect<T = unknown>(actual: T): Matchers<T>;
}
