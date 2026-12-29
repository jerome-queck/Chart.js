# Nearest observations at the same hour

Run `npm install` and `npm run dev` and open the local URL. This sample uses Chart.js 4.6.4.

Move the pointer just to the left of 9, then to the right. Keep it closer to 9 than to either 8 or 10. Try the same with **Reverse hours** checked.

All three points at 9 have the same x distance from the pointer. The tooltip should show 18, 21 and 24 together. Instead it jumps between 18 and 24. At 8 and 10 only one reading should appear.

The images show the same pointer position on local Chromium builds before and after expanding the search bounds to include equal coordinates. The sample runs the unpatched release.

### Before

![One reading shown](before.png)

### After

![Three readings shown](after.png)
