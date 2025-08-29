"use client";

import { useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faMoon,
  faSun,
  faCopy,
} from "@fortawesome/free-solid-svg-icons";

import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";
import { motion } from "framer-motion";

export default function Home() {
  const enc = useMemo(() => new Tiktoken(o200k_base), []);
  const [input, setInput] = useState("");
  const [tokens, setTokens] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  function tokenizer(userQuery) {
    return enc.encode(userQuery);
  }

  function detokenizer(token) {
    try {
      const decoded = enc.decode([token]);
      return decoded.trim() === "" ? "␣" : decoded; // show ␣ for spaces
    } catch {
      return "?";
    }
  }

  function onChange(e) {
    setInput(e);
    setTokens(tokenizer(e));
  }

  const tokenColors = {
    low: "bg-green-500",
    mid: "bg-yellow-500",
    high: "bg-red-500",
  };

  function getTokenColor(token) {
    if (token < 2000) return tokenColors.low;
    if (token < 20000) return tokenColors.mid;
    return tokenColors.high;
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard ✅");
  }

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-gray-900 text-gray-100 flex flex-col"
          : "min-h-screen bg-gray-50 text-gray-900 flex flex-col"
      }
    >
      {/* Navbar */}
      <nav
        className={
          darkMode
            ? "bg-gray-800 shadow-md px-6 py-4 flex items-center justify-between"
            : "bg-white shadow-md px-6 py-4 flex items-center justify-between"
        }
      >
        <div className="flex items-center space-x-2">
          <FontAwesomeIcon icon={faBolt} className="w-6 h-6 text-indigo-500" />
          <span className="text-xl font-semibold">Tokenizer App</span>
        </div>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 flex items-center space-x-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
        >
          <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
          <span>{darkMode ? "Light" : "Dark"}</span>
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-center mb-10">
          Welcome to Tokenizer App
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Input Form */}
          <div
            className={
              darkMode
                ? "bg-gray-800 rounded-2xl shadow p-6"
                : "bg-white rounded-2xl shadow p-6"
            }
          >
            <h2 className="text-lg font-semibold mb-4">Enter Text</h2>
            <textarea
              value={input}
              onChange={(e) => onChange(e.target.value)}
              className={
                darkMode
                  ? "w-full h-32 bg-gray-900 border border-gray-700 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
                  : "w-full h-32 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500"
              }
              placeholder="Type something..."
            />
          </div>

          {/* Tokens */}
          <div
            className={
              darkMode
                ? "bg-gray-800 rounded-2xl shadow p-6"
                : "bg-white rounded-2xl shadow p-6"
            }
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Tokens</h2>
              {tokens.length > 0 && (
                <button
                  onClick={() => copyToClipboard(tokens.join(", "))}
                  className="text-sm flex items-center space-x-1 px-2 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  <FontAwesomeIcon icon={faCopy} />
                  <span>Copy</span>
                </button>
              )}
            </div>

            <div
              className={
                darkMode
                  ? "h-32 border border-gray-700 rounded-lg p-3 bg-gray-900 overflow-y-auto"
                  : "h-32 border rounded-lg p-3 bg-gray-50 overflow-y-auto"
              }
            >
              {input ? (
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {tokens.map((token, idx) => (
                    <motion.span
                      key={idx}
                      className={`${getTokenColor(
                        token
                      )} text-white px-3 py-1 rounded-full text-sm font-medium shadow`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.02 }}
                    >
                      {token}
                    </motion.span>
                  ))}
                </motion.div>
              ) : (
                "Waiting for input..."
              )}
            </div>

            {/* Stats */}
            {tokens.length > 0 && (
              <div className="mt-3 text-sm opacity-80">
                <p>Total Tokens: {tokens.length}</p>
                <p>
                  Avg Token Value:{" "}
                  {Math.round(
                    tokens.reduce((a, b) => a + b, 0) / tokens.length
                  )}
                </p>
              </div>
            )}
          </div>

          {/* Word Breakdown */}
          <div
            className={
              darkMode
                ? "bg-gray-800 rounded-2xl shadow p-6"
                : "bg-white rounded-2xl shadow p-6"
            }
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Word Breakdown</h2>
              {tokens.length > 0 && (
                <button
                  onClick={() =>
                    copyToClipboard(
                      tokens.map((t) => `${detokenizer(t)} (${t})`).join(", ")
                    )
                  }
                  className="text-sm flex items-center space-x-1 px-2 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  <FontAwesomeIcon icon={faCopy} />
                  <span>Copy</span>
                </button>
              )}
            </div>
            <div
              className={
                darkMode
                  ? "h-32 border border-gray-700 rounded-lg p-3 bg-gray-900 overflow-auto"
                  : "h-32 border rounded-lg p-3 bg-gray-50 overflow-auto"
              }
            >
              {input ? (
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {tokens.map((t, idx) => (
                    <motion.span
                      key={idx}
                      className={`px-2 py-1 rounded-lg text-sm font-mono text-white shadow ${getTokenColor(
                        t
                      )}`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.02 }}
                    >
                      {detokenizer(t)}{" "}
                      <span className="text-gray-200">({t})</span>
                    </motion.span>
                  ))}
                </motion.div>
              ) : (
                "Waiting for input..."
              )}
            </div>
          </div>

          {/* Character Count */}
          <div
            className={
              darkMode
                ? "bg-gray-800 rounded-2xl shadow p-6"
                : "bg-white rounded-2xl shadow p-6"
            }
          >
            <h2 className="text-lg font-semibold mb-4">Character Count</h2>
            <div
              className={
                darkMode
                  ? "h-32 border border-gray-700 rounded-lg p-3 bg-gray-900"
                  : "h-32 border rounded-lg p-3 bg-gray-50"
              }
            >
              {input
                ? [...input].length + " characters"
                : "Waiting for input..."}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
