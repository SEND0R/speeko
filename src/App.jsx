/**
 * @file App.jsx
 * @description Main application layout — unified single-screen design.
 *
 * LAYOUT:
 *   1. Viewport-locked: h-screen w-screen flex flex-col overflow-hidden bg-[#16213E]
 *   2. File drop zone max-h-32
 *   3. Text input display flex-1 overflow-y-auto
 *   4. Control bar always visible at the bottom
 */
import React, { useContext, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { FileDropZone } from './components/FileDropZone';
import { ControlBar } from './components/ControlBar';
import { ThemeProvider } from './contexts/ThemeContext';
import { TTSProvider, TTSContext } from './contexts/TTSContext';
import { PDFParser } from './services/PDFParser';
import { DOCXParser } from './services/DOCXParser';

const MainApp = () => {
  const { text, setText, isPlaying, currentIndex, lines } = useContext(TTSContext);
  const textareaRef = useRef(null);

  const handleFileDrop = async (file) => {
    try {
      let extractedText = '';
      if (file.name.endsWith('.pdf')) {
        extractedText = await PDFParser.extractText(file);
      } else if (file.name.endsWith('.docx')) {
        extractedText = await DOCXParser.extractText(file);
      } else if (file.name.endsWith('.txt')) {
        extractedText = await file.text();
      }
      setText(extractedText);
    } catch (e) {
      console.error(e);
      alert('Error parsing file: ' + e.message);
    }
  };

  // Highlighting current line via text selection
  useEffect(() => {
    if (isPlaying && currentIndex >= 0 && lines.length > 0 && textareaRef.current) {
      // Find the start and end character index of lines[currentIndex]
      let startOffset = 0;
      for (let i = 0; i < currentIndex; i++) {
        startOffset += lines[i].length + 1; // +1 for the \n
      }
      const endOffset = startOffset + lines[currentIndex].length;
      
      // Avoid forcing scroll if user is interacting, but setSelectionRange works well
      textareaRef.current.setSelectionRange(startOffset, endOffset);
    }
  }, [currentIndex, isPlaying, lines]);

  const wordCount = text.trim().split(/\s+/).filter(w => w.length > 0).length;
  const charCount = text.length;

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#16213E] font-sans text-white">
      <Header />

      <main className="flex-1 flex flex-col p-4 gap-4 max-w-[900px] mx-auto w-full min-h-0">
        <div className="max-h-32 flex-shrink-0">
          <FileDropZone onFileDrop={handleFileDrop} />
        </div>
        
        <div className="flex-1 flex flex-col min-h-0 bg-[#1E293B] rounded-lg shadow-lg border border-slate-700">
          <textarea
            ref={textareaRef}
            autoFocus
            className="flex-1 w-full p-4 resize-none focus:outline-none overflow-y-auto bg-transparent text-white caret-white text-lg leading-relaxed"
            style={{ caretColor: 'white' }}
            placeholder="Paste your text here, or upload a file..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            spellCheck={false}
          />
          <div className="h-10 bg-slate-900 rounded-b-lg flex items-center justify-between px-4 text-sm text-slate-400 border-t border-slate-700">
            <div>Word Count: {wordCount} | Character Count: {charCount}</div>
            <button 
              onClick={() => setText('')} 
              className="hover:text-white transition-colors"
            >
              Clear text
            </button>
          </div>
        </div>
      </main>

      <footer className="h-[80px] flex-shrink-0 flex items-center justify-center px-4 border-t border-slate-700 bg-[#16213E] z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <ControlBar />
      </footer>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <TTSProvider>
        <MainApp />
      </TTSProvider>
    </ThemeProvider>
  );
}

export default App;
