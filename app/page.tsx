"use client";

import { useState, useEffect } from "react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

function renderMath(text: string) {
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);

  return parts.map((part, i) => {
    if (part.startsWith("$$") && part.endsWith("$$")) {
      return <BlockMath key={i} math={part.slice(2, -2)} />;
    } else if (part.startsWith("$") && part.endsWith("$")) {
      return <InlineMath key={i} math={part.slice(1, -1)} />;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Home() {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [notes, setNotes] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("math_notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  function saveNote() {
    if (!title && !text) return;

    const newNotes = [
      { id: Date.now(), title, text },
      ...notes,
    ];

    setNotes(newNotes);
    localStorage.setItem("math_notes", JSON.stringify(newNotes));
    setTitle("");
    setText("");
  }

  function deleteNote(id: number) {
    const newNotes = notes.filter((n) => n.id !== id);
    setNotes(newNotes);
    localStorage.setItem("math_notes", JSON.stringify(newNotes));
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-3xl mx-auto space-y-6">

        <h1 className="text-3xl font-bold text-center">
          🧠 수학 연구 노트
        </h1>

        {/* 제목 입력 */}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="연구 제목"
          className="w-full p-3 rounded bg-gray-800"
        />

        {/* 내용 입력 */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="내용 입력 ($x^2$, $$적분$$ 등)"
          rows={6}
          className="w-full p-3 rounded bg-gray-800"
        />

        {/* 저장 버튼 */}
        <button
          onClick={saveNote}
          className="w-full p-3 bg-blue-600 rounded hover:bg-blue-700"
        >
          💾 저장
        </button>

        {/* 미리보기 */}
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="font-bold mb-2">미리보기</h2>
          {renderMath(text)}
        </div>

        {/* 저장된 노트 목록 */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">📚 저장된 연구</h2>

          {notes.map((n) => (
            <div
              key={n.id}
              className="bg-gray-800 p-4 rounded space-y-2"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-bold">{n.title}</h3>
                <button
                  onClick={() => deleteNote(n.id)}
                  className="text-red-400"
                >
                  삭제
                </button>
              </div>
              <div>{renderMath(n.text)}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
