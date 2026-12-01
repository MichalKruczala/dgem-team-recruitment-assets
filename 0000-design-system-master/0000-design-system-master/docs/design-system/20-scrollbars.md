## Scrollbars

Custom scrollbar styling (Webkit):

```css
.dgem-scrollbar::-webkit-scrollbar { width: 6px; }
.dgem-scrollbar::-webkit-scrollbar-track { background: transparent; }
.dgem-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--grey-300);
  border-radius: 9999px;
}
.dgem-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: var(--grey-400);
}
```

Apply `.dgem-scrollbar` to any scrollable container. Track transparent, thumb
`--grey-300`, width `6px`. The dark theme swaps the thumb for the dark border
tone so it reads against a navy surface.
