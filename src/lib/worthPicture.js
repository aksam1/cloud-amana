// The tall picture of a result, for a story: drawn on this device, sent nowhere by itself.
const W = 1080;
const H = 1920;

export async function storyPicture({ total, counts, say, mode }) {
  const curious = mode === 'curious';
  await document.fonts?.ready;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d');
  if (!g) return null;
  const style = getComputedStyle(document.documentElement);
  const display = style.getPropertyValue('--font-display').trim() || 'serif';
  const body = style.getPropertyValue('--font-body').trim() || 'serif';

  const night = g.createLinearGradient(0, 0, 0, H);
  night.addColorStop(0, '#070a1a');
  night.addColorStop(0.45, '#2a1d12');
  night.addColorStop(1, '#0b0a0e');
  g.fillStyle = night;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(226,187,104,.6)';
  g.lineWidth = 4;
  g.strokeRect(48, 48, W - 96, H - 96);

  const write = (text, y, size, colour, font = body, weight = 400) => {
    g.font = `${weight} ${size}px ${font}`;
    g.fillStyle = colour;
    g.textAlign = 'center';
    g.fillText(text, W / 2, y, W - 160);
  };
  write(curious ? 'What does the Quran value?' : 'What are you worth?', 330, curious ? 68 : 84, '#f7e0a3', display, 600);
  write(total.toLocaleString('en-US'), 760, 300, '#f7e0a3', display, 600);
  write('points, by my own answers', 860, 52, '#d8ccb2');

  g.save();
  g.translate(W / 2, 1040);
  g.rotate(-0.06);
  g.strokeStyle = '#ff9a85';
  g.lineWidth = 7;
  g.font = `600 72px ${display}`;
  const box = g.measureText('Not for sale').width + 90;
  g.strokeRect(-box / 2, -70, box, 130);
  g.fillStyle = '#ff9a85';
  g.textAlign = 'center';
  g.fillText('Not for sale', 0, 22);
  g.restore();

  write(say(curious ? `Loved ${counts.loved}. Pleasing ${counts.pleased}.` : `God loves ${counts.loved}. Pleases Him ${counts.pleased}.`), 1260, 58, '#9fd89a');
  write(curious ? `Disliked ${counts.disliked}. Hated ${counts.hated}.` : `He dislikes ${counts.disliked}. He hates ${counts.hated}.`, 1345, 58, '#ff9a85');
  write(say(curious ? 'By Islam’s measure, from my own answers.' : 'Only God truly knows my worth.'), 1600, 52, '#d8ccb2');
  write('Amanah', 1760, 60, '#e2bb68', display, 600);
  return new Promise((done) => canvas.toBlob(done, 'image/png'));
}
