"use client";

import React, { useState, useEffect } from "react";
import { AppProps } from "@/types/os";

const ROWS = 9;
const COLS = 9;
const MINES = 10;

interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborCount: number;
}

export const MinesweeperApp: React.FC<AppProps> = () => {
  const [board, setBoard] = useState<Cell[][]>([]);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  const initBoard = () => {
    let cells: Cell[][] = [];
    for (let r = 0; r < ROWS; r++) {
      cells[r] = [];
      for (let c = 0; c < COLS; c++) {
        cells[r][c] = {
          row: r,
          col: c,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborCount: 0,
        };
      }
    }

    // کاشت مین‌ها
    let planted = 0;
    while (planted < MINES) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      if (!cells[r][c].isMine) {
        cells[r][c].isMine = true;
        planted++;
      }
    }

    // محاسبه همسایه‌ها
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (cells[r][c].isMine) continue;
        let count = 0;
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (r + dr >= 0 && r + dr < ROWS && c + dc >= 0 && c + dc < COLS) {
              if (cells[r + dr][c + dc].isMine) count++;
            }
          }
        }
        cells[r][c].neighborCount = count;
      }
    }

    setBoard(cells);
    setGameOver(false);
    setWon(false);
  };

  useEffect(() => {
    initBoard();
  }, []);

  const reveal = (r: number, c: number) => {
    if (gameOver || won || board[r][c].isFlagged || board[r][c].isRevealed) return;

    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));

    if (newBoard[r][c].isMine) {
      // باخت
      newBoard.forEach((row) =>
        row.forEach((cell) => {
          if (cell.isMine) cell.isRevealed = true;
        })
      );
      setBoard(newBoard);
      setGameOver(true);
      return;
    }

    const flood = (cr: number, cc: number) => {
      if (cr < 0 || cr >= ROWS || cc < 0 || cc >= COLS) return;
      if (newBoard[cr][cc].isRevealed || newBoard[cr][cc].isFlagged) return;

      newBoard[cr][cc].isRevealed = true;
      if (newBoard[cr][cc].neighborCount === 0 && !newBoard[cr][cc].isMine) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            flood(cr + dr, cc + dc);
          }
        }
      }
    };

    flood(r, c);
    setBoard(newBoard);
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameOver || won || board[r][c].isRevealed) return;
    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));
    newBoard[r][c].isFlagged = !newBoard[r][c].isFlagged;
    setBoard(newBoard);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#c0c0c0] p-2 select-none">
      <div className="win-outset p-3 bg-[#c0c0c0] flex flex-col items-center">
        {/* هدر امتیاز و صورتک */}
        <div className="w-full win-inset bg-[#c0c0c0] p-2 flex justify-between items-center mb-3">
          <span className="font-mono bg-black text-red-600 px-2 text-base font-bold">
            010
          </span>
          <button
            onClick={initBoard}
            className="w-7 h-7 win-outset active:win-inset flex items-center justify-center text-base"
          >
            {gameOver ? "😵" : won ? "😎" : "🙂"}
          </button>
          <span className="font-mono bg-black text-red-600 px-2 text-base font-bold">
            000
          </span>
        </div>

        {/* صفحه ۹ در ۹ */}
        <div className="win-inset bg-[#808080] p-1 grid grid-cols-9 gap-[1px]">
          {board.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                onClick={() => reveal(r, c)}
                onContextMenu={(e) => toggleFlag(e, r, c)}
                className={`w-6 h-6 text-xs font-bold flex items-center justify-center ${
                  cell.isRevealed
                    ? "border border-[#7b7b7b] bg-[#c0c0c0]"
                    : "win-outset bg-[#c0c0c0] active:win-inset"
                }`}
              >
                {cell.isRevealed ? (
                  cell.isMine ? (
                    "💣"
                  ) : cell.neighborCount > 0 ? (
                    <span
                      style={{
                        color:
                          ["#0000ff", "#008000", "#ff0000", "#000080"][
                            cell.neighborCount - 1
                          ] || "#800000",
                      }}
                    >
                      {cell.neighborCount}
                    </span>
                  ) : null
                ) : cell.isFlagged ? (
                  "🚩"
                ) : null}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};