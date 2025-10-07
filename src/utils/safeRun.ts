/**
 * safeRun
 *
 * Utility function to wrap a callback in a try/catch block for safe execution.
 * Logs any errors to the console with an optional label, and prevents the app from crashing.
 *
 * @template T - The type of the function to wrap
 * @param {T} fn - The function to wrap safely
 * @param {string} [label] - Optional label for error logging context
 * @returns {T} A new function with the same signature as fn, but with error handling
 */
export function safeRun<T extends (...args: any[]) => any>(fn: T, label?: string): T {
  return ((...args: Parameters<T>) => {
    try {
      return fn(...args);
    } catch (err) {
      console.warn(`[SafeRun${label ? `:${label}` : ''}]`, err);
    }
  }) as T;
}
