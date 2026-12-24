import type { ReactNode } from "react";
import Link from "next/link";

function headingId(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function renderInline(text: string): ReactNode[] {
  const token = /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|\\\([^\n]+?\\\))/g;
  return text.split(token).filter(Boolean).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) return <Link key={index} href={link[2]!}>{link[1]}</Link>;
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("\\(") && part.endsWith("\\)")) return <span className="math-inline" key={index}>{part}</span>;
    return part;
  });
}

function isTableDelimiter(line: string): boolean {
  const cells = line.trim().replace(/^\||\|$/g, "").split("|");
  return cells.length > 1 && cells.every((cell) => /^\s*:?-{3,}:?\s*$/.test(cell));
}

function tableCells(line: string): string[] {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

export function LessonMarkdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let code: string[] = [];
  let inCode = false;
  let inMath = false;
  let math: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) { blocks.push(<p key={blocks.length}>{renderInline(paragraph.join(" "))}</p>); paragraph = []; }
  };
  const flushList = () => {
    if (!list.length || !listType) return;
    const items = list.map((item, index) => <li key={index}>{renderInline(item)}</li>);
    blocks.push(listType === "ul" ? <ul key={blocks.length}>{items}</ul> : <ol key={blocks.length}>{items}</ol>);
    list = []; listType = null;
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index]!;
    if (line.trim() === "\\[") { flushParagraph(); flushList(); inMath = true; math = []; continue; }
    if (line.trim() === "\\]") { blocks.push(<div className="math-block" key={blocks.length}>{`\\[\n${math.join("\n")}\n\\]`}</div>); inMath = false; math = []; continue; }
    if (inMath) { math.push(line); continue; }
    if (line.startsWith("```")) {
      flushParagraph(); flushList();
      if (inCode) { blocks.push(<pre key={blocks.length}><code>{code.join("\n")}</code></pre>); code = []; }
      inCode = !inCode; continue;
    }
    if (inCode) { code.push(line); continue; }
    if (index + 1 < lines.length && line.includes("|") && isTableDelimiter(lines[index + 1]!)) {
      flushParagraph(); flushList();
      const header = tableCells(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && lines[index]!.trim() && lines[index]!.includes("|")) {
        rows.push(tableCells(lines[index]!)); index += 1;
      }
      index -= 1;
      blocks.push(<div className="table-scroll" key={blocks.length}><table><thead><tr>{header.map((cell, cellIndex) => <th key={cellIndex}>{renderInline(cell)}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{header.map((_, cellIndex) => <td key={cellIndex}>{renderInline(row[cellIndex] ?? "")}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    if (!line.trim()) { flushParagraph(); flushList(); continue; }
    if (line.startsWith("$$")) {
      flushParagraph(); flushList();
      blocks.push(<div className="math-block" key={blocks.length}>{`\\[${line.replace(/^\$\$|\$\$$/g, "")}\\]`}</div>);
      continue;
    }
    const heading = /^(#{1,3})\s+(.+)$/.exec(line);
    if (heading) {
      flushParagraph(); flushList();
      const content = renderInline(heading[2]!);
      const key = blocks.length;
      if (heading[1] === "#") blocks.push(<h1 key={key}>{content}</h1>);
      else if (heading[1] === "##") blocks.push(<h2 id={headingId(heading[2]!)} key={key}>{content}</h2>);
      else blocks.push(<h3 id={headingId(heading[2]!)} key={key}>{content}</h3>);
      continue;
    }
    const bullet = /^[-*]\s+(.+)$/.exec(line);
    const ordered = /^\d+\.\s+(.+)$/.exec(line);
    if (bullet || ordered) {
      flushParagraph();
      const nextType = bullet ? "ul" : "ol";
      if (listType && listType !== nextType) flushList();
      listType = nextType; list.push((bullet ?? ordered)![1]!); continue;
    }
    flushList(); paragraph.push(line.trim());
  }
  flushParagraph(); flushList();
  if (inCode && code.length) blocks.push(<pre key={blocks.length}><code>{code.join("\n")}</code></pre>);
  return <div className="lesson-prose">{blocks}</div>;
}
