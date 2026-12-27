import knitting from './knitting.mjs';
import crossStitch from './cross-stitch.mjs';
import delft from './delft.mjs';
import kolam from './kolam.mjs';
import tartan from './tartan.mjs';
import jogakbo from './jogakbo.mjs';
import sashiko from './sashiko.mjs';
import ironwork from './ironwork.mjs';
import zellige from './zellige.mjs';
import papelPicado from './papel-picado.mjs';
import papercut from './papercut.mjs';
import quilt from './quilt.mjs';
import calcada from './calcada.mjs';

export const CRAFTS = [knitting, delft, kolam, papelPicado, sashiko, tartan, zellige, crossStitch, jogakbo, ironwork, quilt, papercut, calcada];
export const craft = (id) => CRAFTS.find((c) => c.id === id);
/** The nine that share the year in the `world` sampler. */
export const WORLD = ['knitting', 'delft', 'kolam', 'papel-picado', 'sashiko', 'zellige', 'cross-stitch', 'ironwork', 'quilt'];
