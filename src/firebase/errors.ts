
'use client';

/**
 * Defines the context for a Firestore security rule violation.
 * This information is used to generate a rich, informative error message
 * that helps developers quickly debug their security rules.
 */
export type SecurityRuleContext = {
  /** The Firestore path of the resource being accessed (e.g., 'users/userId'). */
  path: string;
  /** The type of operation that was denied ('get', 'list', 'create', 'update', 'delete'). */
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  /**
   * The data being sent with the request (for 'create' and 'update' operations).
   * This helps in debugging rules that inspect `request.resource.data`.
   */
  requestResourceData?: any;
};

/**
 * A custom error class specifically for Firestore permission-denied errors.
 *
 * This class is designed to be thrown in the Next.js development environment.
 * When an instance of this error is thrown, the Next.js development overlay
 * will display a detailed, structured error message, making it much easier
 * to understand and debug Firestore Security Rules.
 *
 * It captures the essential context of the denied request (path, operation, data)
 * and formats it into a user-friendly error message.
 */
export class FirestorePermissionError extends Error {
  /**
   * Holds the structured context of the security rule violation.
   * This is public so that error handling components can access it.
   */
  public context: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    // Construct the detailed error message for the Next.js overlay.
    const message = `
Firestore Security Rules: PERMISSION_DENIED

A Firestore request was blocked by your security rules.

Review the details below to diagnose the issue.

- PATH:
  ${context.path}

- OPERATION:
  ${context.operation.toUpperCase()}

- DATA (for create/update operations):
${
  context.requestResourceData
    ? JSON.stringify(context.requestResourceData, null, 2)
    : '  (No data sent with this request)'
}
`;

    // Pass the formatted message to the base Error class.
    super(message);

    // Set the name of the error for clear identification.
    this.name = 'FirestorePermissionError';
    this.context = context;

    // This line is to maintain proper stack trace in V8 environments (like Node.js and Chrome).
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, FirestorePermissionError);
    }
  }
}
