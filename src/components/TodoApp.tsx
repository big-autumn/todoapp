"use client";

import { useEffect, useRef, useState } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
  createdAt: number;
};

const STORAGE_KEY = "todo-app:tasks";

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setTodos(JSON.parse(raw));
      }
    } catch {
      // 破損データは無視して初期状態から始める
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, hydrated]);

  const addTodo = () => {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      { id: createId(), text, done: false, createdAt: Date.now() },
      ...prev,
    ]);
    setInput("");
    inputRef.current?.focus();
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="w-full max-w-md">
      <header className="mb-8 text-center">
        <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-accentSoft px-3 py-1 text-xs font-medium text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          シンプルToDo
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-ink">
          今日のタスク
        </h1>
      </header>

      <div className="rounded-3xl border border-black/5 bg-white/80 p-5 shadow-card backdrop-blur-sm sm:p-6">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
            type="text"
            placeholder="タスクを入力..."
            aria-label="新しいタスク"
            className="w-full rounded-xl border border-black/10 bg-base/60 px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <button
            onClick={addTodo}
            disabled={!input.trim()}
            className="shrink-0 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40"
          >
            追加
          </button>
        </div>

        <ul className="mt-5 flex flex-col gap-2">
          {todos.length === 0 && (
            <li className="flex flex-col items-center gap-2 py-10 text-center text-muted">
              <span className="text-3xl">📝</span>
              <p className="text-sm">タスクはまだありません</p>
            </li>
          )}

          {todos.map((todo) => (
            <li
              key={todo.id}
              className="group flex animate-fade-in items-center gap-3 rounded-xl border border-black/5 bg-white px-3 py-3 transition hover:border-accent/20 hover:shadow-sm"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                aria-label={todo.done ? "未完了に戻す" : "完了にする"}
                aria-pressed={todo.done}
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                  todo.done
                    ? "border-accent bg-accent text-white"
                    : "border-black/20 text-transparent hover:border-accent"
                }`}
              >
                <svg
                  viewBox="0 0 12 10"
                  fill="none"
                  className="h-2.5 w-2.5"
                  aria-hidden="true"
                >
                  <path
                    d="M1 5L4.5 8.5L11 1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <span
                className={`flex-1 break-all text-sm transition ${
                  todo.done ? "text-muted line-through" : "text-ink"
                }`}
              >
                {todo.text}
              </span>

              <button
                onClick={() => deleteTodo(todo.id)}
                aria-label="タスクを削除"
                className="shrink-0 rounded-lg p-1.5 text-muted opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6h12M8 6V4.5A1.5 1.5 0 0 1 9.5 3h1A1.5 1.5 0 0 1 12 4.5V6m2 0v9.5A1.5 1.5 0 0 1 12.5 17h-5A1.5 1.5 0 0 1 6 15.5V6h8Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4 text-xs text-muted">
            <span>残り {remaining} 件</span>
            <span>全 {todos.length} 件</span>
          </div>
        )}
      </div>
    </div>
  );
}
