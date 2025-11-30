/**
 * Base64 to File Converter
 * 
 * How to run:
 * Simply open index.html in any modern web browser. No server or backend is required.
 * 
 * Features:
 * - Decodes Base64 strings (with or without data URI prefix)
 * - Auto-detects MIME type from data URIs
 * - Downloads the result as a file
 * - Fully client-side processing
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const base64Input = document.getElementById('base64-input');
    const filenameInput = document.getElementById('filename-input');
    const mimeInput = document.getElementById('mime-input');
    const decodeBtn = document.getElementById('decode-btn');
    const clearBtn = document.getElementById('clear-btn');
    const statusMessage = document.getElementById('status-message');
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // --- Theme Handling ---

    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    // Toggle theme
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // --- Core Functionality ---

    /**
     * Parses a Base64 string, handling data URIs if present.
     * @param {string} input - The raw input string.
     * @returns {object} - { base64: string, mime: string|null }
     */
    function parseInput(input) {
        const trimmed = input.trim();
        const dataUriPattern = /^data:([^;]+);base64,(.+)$/s; // s flag for dotAll (multiline)
        const match = trimmed.match(dataUriPattern);

        if (match) {
            return {
                mime: match[1],
                base64: match[2]
            };
        }

        return {
            mime: null,
            base64: trimmed
        };
    }

    /**
     * Converts a Base64 string to a Blob.
     * @param {string} base64 - The Base64 string.
     * @param {string} mimeType - The MIME type.
     * @returns {Blob}
     */
    function base64ToBlob(base64, mimeType) {
        const byteCharacters = atob(base64);
        const byteArrays = [];
        const sliceSize = 1024; // Process in chunks to avoid stack overflow on large files

        for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
            const slice = byteCharacters.slice(offset, offset + sliceSize);
            const byteNumbers = new Array(slice.length);

            for (let i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }

            const byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }

        return new Blob(byteArrays, { type: mimeType });
    }

    /**
     * Triggers a file download.
     * @param {Blob} blob - The file data.
     * @param {string} filename - The name of the file.
     */
    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();

        // Cleanup
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 100);
    }

    /**
     * Displays a status message.
     * @param {string} message - The message text.
     * @param {string} type - 'success' or 'error'.
     */
    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
    }

    /**
     * Clears the status message.
     */
    function clearStatus() {
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';
    }

    // --- Event Listeners ---

    // Auto-detect MIME type when user pastes into textarea
    base64Input.addEventListener('input', () => {
        const { mime } = parseInput(base64Input.value);
        if (mime) {
            mimeInput.value = mime;
            // Optional: Suggest extension based on mime if filename is empty
            // Keeping it simple for now as per requirements
        }
    });

    decodeBtn.addEventListener('click', async () => {
        clearStatus();
        const rawInput = base64Input.value;

        if (!rawInput.trim()) {
            showStatus('Please enter a Base64 string.', 'error');
            return;
        }

        // Show loading state
        const originalBtnText = decodeBtn.textContent;
        decodeBtn.textContent = 'Processing...';
        decodeBtn.disabled = true;

        // Use setTimeout to allow UI to update before heavy processing
        setTimeout(() => {
            try {
                const { base64, mime: detectedMime } = parseInput(rawInput);

                // Determine final MIME type and filename
                const mimeType = mimeInput.value.trim() || detectedMime || 'application/octet-stream';
                const filename = filenameInput.value.trim() || 'output.bin';

                // Validate Base64 characters (simple check)
                if (!/^[A-Za-z0-9+/]*={0,2}$/.test(base64.replace(/\s/g, ''))) {
                    // Note: atob will throw if it's truly invalid, but this regex catches obvious non-base64 chars
                    // However, standard base64 regex is tricky with whitespace. 
                    // Let's rely on atob() failure for robust validation.
                }

                const blob = base64ToBlob(base64, mimeType);
                downloadBlob(blob, filename);

                showStatus('File generated and download triggered.', 'success');
            } catch (error) {
                console.error(error);
                showStatus('The Base64 string appears to be invalid. Please check and try again.', 'error');
            } finally {
                // Reset button state
                decodeBtn.textContent = originalBtnText;
                decodeBtn.disabled = false;
            }
        }, 50);
    });

    clearBtn.addEventListener('click', () => {
        base64Input.value = '';
        filenameInput.value = '';
        mimeInput.value = '';
        clearStatus();
        base64Input.focus();
    });
});
