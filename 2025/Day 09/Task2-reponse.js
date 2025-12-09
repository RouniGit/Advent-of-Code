const fs = require('fs');

// Ta partie lecture de fichier
let input = fs
    .readFileSync("input.txt", "utf8")
    .trim()
    .split("\n")
    .map((x) => x.trim().split(",").map(Number));

function solve(pointsArray) {
    // 1. Conversion légère pour manipuler des objets {x, y} plus lisibles
    const points = pointsArray.map(([x, y]) => ({ x, y }));
    const N = points.length;
    let maxArea = 0;

    console.log(`Analyse de ${N} points...`);

    // 2. Préparer les segments (bords du polygone)
    const edges = [];
    for (let i = 0; i < N; i++) {
        const p1 = points[i];
        const p2 = points[(i + 1) % N]; // Le dernier boucle sur le premier
        edges.push({ p1, p2 });
    }

    // 3. Tester chaque paire de points comme coins opposés
    // Complexité O(N^3) : peut être lent si N > 1000, d'où le log de progression
    for (let i = 0; i < N; i++) {

        // Petit log de progression tous les 100 points
        if (i % 100 === 0) console.log(`Progression : point ${i} / ${N}`);

        for (let j = i + 1; j < N; j++) {
            const pA = points[i];
            const pB = points[j];

            // Calcul dimensions (tuiles inclusives donc +1)
            const width = Math.abs(pA.x - pB.x) + 1;
            const height = Math.abs(pA.y - pB.y) + 1;
            const currentArea = width * height;

            // Optimisation majeure : on ne vérifie la validité que si l'aire est > au max actuel
            if (currentArea <= maxArea) continue;

            const minX = Math.min(pA.x, pB.x);
            const maxX = Math.max(pA.x, pB.x);
            const minY = Math.min(pA.y, pB.y);
            const maxY = Math.max(pA.y, pB.y);

            // 4. Vérification lourde
            if (isRectangleValid(minX, maxX, minY, maxY, edges)) {
                maxArea = currentArea;
                // console.log(`Nouveau max trouvé : ${maxArea}`); // Décommenter pour voir les updates en direct
            }
        }
    }

    return maxArea;
}

// Vérifie si le rectangle est valide (pas de croisement + centre à l'intérieur)
function isRectangleValid(minX, maxX, minY, maxY, edges) {

    // Étape A : Vérifier si un bord du polygone coupe l'INTÉRIEUR du rectangle
    for (const edge of edges) {
        const ex1 = edge.p1.x;
        const ex2 = edge.p2.x;
        const ey1 = edge.p1.y;
        const ey2 = edge.p2.y;

        const isVertical = (ex1 === ex2);

        if (isVertical) {
            // Bord vertical
            // Il coupe si son X est strictement entre les X du rectangle
            // ET si ses Y chevauchent l'intérieur vertical du rectangle
            if (ex1 > minX && ex1 < maxX) {
                const edgeMinY = Math.min(ey1, ey2);
                const edgeMaxY = Math.max(ey1, ey2);
                // On vérifie si le segment [edgeMin, edgeMax] overlap ]minY, maxY[
                if (Math.max(minY, edgeMinY) < Math.min(maxY, edgeMaxY)) {
                    return false;
                }
            }
        } else {
            // Bord horizontal
            if (ey1 > minY && ey1 < maxY) {
                const edgeMinX = Math.min(ex1, ex2);
                const edgeMaxX = Math.max(ex1, ex2);
                if (Math.max(minX, edgeMinX) < Math.min(maxX, edgeMaxX)) {
                    return false;
                }
            }
        }
    }

    // Étape B : Vérifier si le rectangle est DEDANS (Ray Casting sur le centre)
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    // On ajoute un tout petit offset pour ne jamais tomber pile sur un sommet ou un bord
    const testX = midX + 0.001;
    const testY = midY + 0.001;

    let intersections = 0;
    for (const edge of edges) {
        const x1 = edge.p1.x;
        const x2 = edge.p2.x;
        const y1 = edge.p1.y;
        const y2 = edge.p2.y;

        const isVertical = (x1 === x2);

        // Rayon horizontal vers la droite
        if (isVertical) {
            const edgeMinY = Math.min(y1, y2);
            const edgeMaxY = Math.max(y1, y2);

            // Si le mur est à droite ET que notre Y est "en face" du mur
            if (x1 > testX && testY >= edgeMinY && testY < edgeMaxY) {
                intersections++;
            }
        }
    }

    // Impair = Dedans, Pair = Dehors
    return (intersections % 2 !== 0);
}

// Lancement
console.time("Calcul");
const result = solve(input);
console.timeEnd("Calcul");

console.log("----------------------------");
console.log("RÉPONSE FINALE :", result);
console.log("----------------------------");