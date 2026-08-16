"""Streamlit wrapper for the MFI FieldGuard prototype.

The prototype is a React/Vite single-page app. Streamlit Cloud only runs
Python, so the app is pre-built into a single self-contained HTML file
(streamlit_bundle.html, produced by `npm run build:streamlit`) and embedded
here in an iframe.

To refresh after changing the React app:
    npm run build:streamlit
    git commit streamlit_bundle.html && git push
"""

from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="MFI FieldGuard",
    page_icon="🛡️",
    layout="centered",
)

BUNDLE = Path(__file__).parent / "streamlit_bundle.html"

if not BUNDLE.exists():
    st.error(
        "streamlit_bundle.html not found. Run `npm run build:streamlit` and "
        "commit the file."
    )
    st.stop()

html = BUNDLE.read_text(encoding="utf-8")

# Trim Streamlit's default padding so the phone frame gets the full width.
st.markdown(
    """
    <style>
      .block-container { padding: 0.5rem 0 0 0; max-width: 460px; }
      header[data-testid="stHeader"] { height: 0; }
      #MainMenu, footer { visibility: hidden; }
    </style>
    """,
    unsafe_allow_html=True,
)

# 900px comfortably fits the 844px phone frame; the app scrolls inside itself.
components.html(html, height=900, scrolling=True)
