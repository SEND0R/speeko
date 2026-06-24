# Speeko 🎙️

**Speeko** is a modern, single-viewport Text-to-Speech (TTS) reading application built with React and Tailwind CSS. It allows users to read, edit, and listen to documents (PDF, DOCX, TXT) seamlessly, featuring native text-selection highlighting, real-time editing, and customizable playback controls.

![Speeko Screenshot](https://via.placeholder.com/800x400.png?text=Speeko+App+Interface)

## ✨ Features

- **Unified Single-Screen Workflow**: A fixed viewport layout that prevents global scrolling. The centerpiece is a fully editable text area.
- **Multi-Format File Support**: Drag and drop or upload `.pdf`, `.docx`, and `.txt` files to extract text instantly.
- **Smart Text-to-Speech Engine**: Uses the browser's native Web Speech API to read text out loud. Features a smart loading indicator for processing delays.
- **Line-by-Line Tracking**: Native text selection (`setSelectionRange`) intelligently highlights the active line being spoken.
- **Real-Time Text Statistics**: Live Word Count and Character Count tracking directly in the workspace.
- **Language Detection**: Automatically detects English and Hindi text to apply the correct TTS voice models.
- **Playback Controls**: Play, Pause, Stop, Skip Forward/Backward, and dynamic playback Speed control (0.5x to 3x).
- **Dark & Light Mode**: Built-in theme toggle with carefully crafted UI colors for accessibility.

## 🚀 Quick Start

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/speeko.git
   ```
2. Navigate to the project directory:
   ```bash
   cd speeko
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## 🛠️ Technology Stack

- **Frontend Framework**: React (Vite)
- **Styling**: Tailwind CSS, CSS Variables
- **Icons**: Lucide React
- **Document Parsing**: `pdfjs-dist` (PDF), `mammoth` (DOCX)
- **Audio Generation**: Web Speech API

## 🤝 Contributing

Speeko is entirely open-source! Contributions are always welcome. Please read our `CONTRIBUTING.md` (coming soon) or check the instructions on our branching strategy.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
