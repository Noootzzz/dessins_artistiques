// BOISLEUX Nathan - nathan.boisleux@edu.devinci.fr

// ----------------------------------------------------
let DESSIN = 86;

// ----------------------------------------------------
let NP = 480, PI = Math.PI;

// Paramètres de la fleur
let N = 12000;          // Résolution du tracé
let PETALS = 100;        // Nombre de pétales
let LAYERS = 14;         // Nombre de couches
let SPREAD = NP * 0.45 ; // Taille globale

// ----------------------------------------------------
function setup() 
{
  INIT(720, {svg:true});

  // Configuration graphique pour couleurs vives
  background(0); 
  colorMode(HSB, 360, 100, 100, 100);
  blendMode(ADD);
  noFill();
  strokeWeight(1); 

  let prevX = NP / 2;
  let prevY = NP / 2;

  for (let I = 0; I < N; I++)
  {
    let t = I / N; // Progression de 0 à 1

    // Géométrie : Oscillation complexe pour créer les pétales superposés
    // 'PETALS' ou 'LAYERS' pour changer la forme
    let angle = t * PI * 2 * LAYERS;
    let radOsc = Math.sin(angle * (PETALS / LAYERS)); 
    let radius = SPREAD * t * (0.8 + 0.2 * radOsc);

    X = int(NP * 0.5 + radius * Math.cos(angle));
    Y = int(NP * 0.5 + radius * Math.sin(angle));

    // Couleurs : Spectre complet et saturé (Cyan -> Magenta -> Jaune)
    let hue = (t * 360 + 180) % 360; 
    
    // Saturation et Luminosité au maximum, Alpha moyen pour l'effet de brillance
    stroke(hue, 100, 100, 50);

    // Dessin écran
    if (I > 0) line(prevX, prevY, X, Y);

    // Export traceur
    if (I == 0) LPRINT(`M${X},${Y}`);
    if (I > 0)  LPRINT(`D${X},${Y}`);
    
    prevX = X;
    prevY = Y;
  }
}