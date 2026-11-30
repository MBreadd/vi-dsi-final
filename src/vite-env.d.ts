/// <reference types="vite/client" />
import 'react';

declare global {
  interface ViewTransitionUpdateOptions {
    update: () => void | Promise<void>;
    types?: string[];
  }

  interface ViewTransitionLike {
    finished: Promise<void>;
    ready: Promise<void>;
    updateCallbackDone: Promise<void>;
  }

  interface Document {
    startViewTransition?(
      callbackOrOptions: (() => void | Promise<void>) | ViewTransitionUpdateOptions,
    ): ViewTransitionLike;
  }
}

declare module 'react' {
  interface DialogHTMLAttributes<T> extends HTMLAttributes<T> {
    closedby?: 'any' | 'closerequest' | 'none';
  }
}
