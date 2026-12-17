/**
 * Portfolio d'Eye Design (adresse : /portfolio), à envoyer aux prospects.
 * Trois modèles : Nature (Écuries de Paraguy), Tradition (Haras de Montesugui), Club (Domaine de la Carmelle).
 * Uniquement des structures fictives : ni Poigny ni Sourdun, qui portent de vrais noms.
 * Captures dans images.ts ; {{ORIGIN}} = adresse publique du CMS (aperçu du lien dans les e-mails).
 */
export const portfolioTemplate = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8">
<title>Sites pour écuries</title>
<meta name="description" content="Trois modèles de sites pour centres équestres, haras et pensions, à parcourir en ligne.">
<meta name="robots" content="noindex">
<meta property="og:title" content="Sites pour écuries, par Eye Design">
<meta property="og:description" content="Trois modèles pour centres équestres, haras et pensions, à parcourir en ligne.">
<meta property="og:image" content="{{ORIGIN}}/portfolio/img/tradition-bureau.webp">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#151613);--ink:light-dark(#1b1d18,#f1f2ec);--line:light-dark(#d9dbd2,#3a3c35)}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.55 "Schibsted Grotesk",system-ui,sans-serif;overflow-x:clip}
h1,h2,h3,p,ul,ol,figure{margin:0}ul,ol{padding:0;list-style:none}
h1,h2{font-weight:800;line-height:1.05;letter-spacing:-.025em;text-wrap:balance}
h1{font-size:clamp(34px,5.2vw,52px)}h2{font-size:clamp(32px,4.4vw,48px)}
img{display:block;width:100%;height:auto}
a{color:inherit}:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.in{width:min(1240px,100% - max(32px,8vw));margin-inline:auto}
.nature{--c:#b8d58a;--t:#22301a;--b:#3a5a22;--bt:#fff}
.tradition{--c:#73201f;--t:#fff8ea;--b:#e9c878;--bt:#3a0f0e}
.club{--c:#173f9c;--t:#fff;--b:#e2bd6a;--bt:#10244f}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation:none!important;transition:none!important}}
</style></head><body>
<style>
header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding-block:14px}
header b{font-weight:800;font-size:20px;letter-spacing:-.02em}
header nav{display:flex;gap:22px}header a{display:flex;align-items:center;min-height:44px;font-weight:500;text-underline-offset:4px}
header nav a:not(:hover){text-decoration:none}
@media(max-width:560px){header nav a:nth-child(2){display:none}}
.intro{display:grid;grid-template-columns:1.25fr 1fr;gap:20px 56px;align-items:end;padding-block:clamp(20px,3vw,44px) clamp(26px,3vw,44px)}
@media(max-width:760px){.intro{grid-template-columns:1fr}}
.doors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.doors a{background:var(--c);color:var(--t);text-decoration:none;padding:clamp(14px,2.2vw,30px) clamp(10px,4vw,60px) 0;height:clamp(270px,44vw,560px);overflow:hidden;display:flex;flex-direction:column;gap:clamp(12px,2vw,26px)}
.doors strong{font-size:clamp(17px,2.6vw,34px);font-weight:800;letter-spacing:-.02em;line-height:1.1}
.doors img{border-radius:clamp(12px,2vw,28px) clamp(12px,2vw,28px) 0 0;border:clamp(3px,.6vw,8px) solid #14150f;border-bottom:0;box-shadow:0 10px 40px #0005;transition:transform .35s}
.doors a:hover img{transform:translateY(-10px)}
</style>
<header class="in"><b>Eye Design</b><nav aria-label="Sections"><a href="#modeles">Les modèles</a><a href="#gestion">La gestion</a><a href="#contact">Contact</a></nav></header>
<main>
<section class="in intro"><h1>Choisissez le site qui ressemble à votre écurie</h1>
<p>Trois modèles pensés pour les centres équestres, les haras et les pensions. Ouvrez-les et parcourez-les comme un visiteur. Le vôtre reprendra votre nom, vos photos, vos cours et vos tarifs.</p></section>
<nav class="doors" aria-label="Les trois modèles">
<a class="nature" href="#nature"><strong>Nature</strong><img src="/portfolio/img/nature-mobile.webp" width="640" height="1311" alt="Modèle Nature sur téléphone"></a>
<a class="tradition" href="#tradition"><strong>Tradition</strong><img src="/portfolio/img/tradition-mobile.webp" width="640" height="1249" alt="Modèle Tradition sur téléphone"></a>
<a class="club" href="#club"><strong>Club</strong><img src="/portfolio/img/club-mobile.webp" width="640" height="1311" alt="Modèle Club sur téléphone"></a>
</nav>
<style>
.model{background:var(--c);color:var(--t);padding-block:clamp(44px,6vw,88px)}
.top{display:grid;grid-template-columns:1fr 1fr;gap:18px 56px;align-items:start;margin-bottom:clamp(26px,4vw,48px)}
.top p{font-size:18px}
.btn{display:inline-flex;align-items:center;min-height:50px;padding:10px 24px;margin-top:20px;border-radius:8px;background:var(--b);color:var(--bt);font-weight:700;text-decoration:none}.btn:hover{text-decoration:underline;text-underline-offset:4px}
.shots{display:grid;grid-template-columns:minmax(0,1fr) 23%;gap:clamp(12px,2.4vw,32px);align-items:end}
.win{border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 18px 50px #0004}
.win::before{content:"";display:block;height:26px;background:radial-gradient(circle at 18px 13px,#b9bab3 4.5px,#0000 5px),radial-gradient(circle at 34px 13px,#b9bab3 4.5px,#0000 5px),radial-gradient(circle at 50px 13px,#b9bab3 4.5px,#0000 5px),#eeeee9}
.tel{border:clamp(3px,.6vw,8px) solid #14150f;border-radius:clamp(12px,2.2vw,30px);overflow:hidden;box-shadow:0 18px 50px #0004}
.more{display:grid;grid-template-columns:1.2fr 1fr;gap:24px 56px;align-items:center;margin-top:clamp(28px,4vw,56px)}
.more h3{font-size:24px;line-height:1.2;margin-bottom:14px}
.more li{padding-block:11px;border-top:1px solid color-mix(in srgb,var(--t) 28%,transparent)}
@media(max-width:760px){.top,.more{grid-template-columns:1fr}.more div{order:-1}}
</style>
<div id="modeles">
<section class="model nature" id="nature"><div class="in">
<div class="top"><h2>Nature, chaleureux et vivant</h2><div><p>Pour une écurie familiale ou un poney-club au vert. Le ton est proche, les couleurs sont fraîches et le visiteur explore l’écurie en touchant l’écran.</p><a class="btn" target="_blank" rel="noopener" href="/sites/ecuries-paraguy">Visiter le modèle Nature</a></div></div>
<div class="shots"><figure class="win"><img src="/portfolio/img/nature-bureau.webp" width="1440" height="860" loading="lazy" alt="Accueil du modèle Nature sur ordinateur : écurie en bois au soleil couchant"></figure><figure class="tel"><img src="/portfolio/img/nature-mobile.webp" width="640" height="1311" loading="lazy" alt="Accueil du modèle Nature sur téléphone"></figure></div>
<div class="more"><figure class="win"><img src="/portfolio/img/nature-detail.webp" width="1440" height="860" loading="lazy" alt="Plan interactif avec boxes, paddocks et carrière"></figure><div><h3>Un plan de l’écurie à explorer</h3><ul><li>Boxes, paddocks et carrière détaillés au toucher</li><li>Services triés selon le profil : débutant, loisir, concours, propriétaire</li><li>Calcul du budget d’une saison à cheval</li><li>Bandeau d’annonce pour vos prochains stages</li></ul></div></div>
</div></section>
<section class="model tradition" id="tradition"><div class="in">
<div class="top"><h2>Tradition, classique et soigné</h2><div><p>Pour un haras ou une pension haut de gamme. Bordeaux, ivoire et or, typographie élégante et vouvoiement : le site inspire confiance aux propriétaires.</p><a class="btn" target="_blank" rel="noopener" href="/sites/haras-montesugui">Visiter le modèle Tradition</a></div></div>
<div class="shots"><figure class="win"><img src="/portfolio/img/tradition-bureau.webp" width="1440" height="818" loading="lazy" alt="Accueil du modèle Tradition sur ordinateur : haras vu du ciel"></figure><figure class="tel"><img src="/portfolio/img/tradition-mobile.webp" width="640" height="1249" loading="lazy" alt="Accueil du modèle Tradition sur téléphone"></figure></div>
<div class="more"><figure class="win"><img src="/portfolio/img/tradition-detail.webp" width="1440" height="860" loading="lazy" alt="Page de tarifs avec onglets et estimation de la saison"></figure><div><h3>Des tarifs clairs, rangés par onglet</h3><ul><li>Cours, pensions et stages séparés</li><li>Estimation de la saison en deux réglages</li><li>Téléphone, e-mail et adresse visibles dès le haut de page</li><li>Galerie photo en grand format</li></ul></div></div>
</div></section>
<section class="model club" id="club"><div class="in">
<div class="top"><h2>Club, complet et pratique</h2><div><p>Pour un centre équestre actif, avec beaucoup de cours et d’événements. Sur téléphone, il se manie comme une application, avec un bouton d’appel toujours à portée de pouce.</p><a class="btn" target="_blank" rel="noopener" href="/sites/domaine-equestre-de-la-carmelle">Visiter le modèle Club</a></div></div>
<div class="shots"><figure class="win"><img src="/portfolio/img/club-bureau.webp" width="1440" height="692" loading="lazy" alt="Accueil du modèle Club sur ordinateur : écuries sous un arc-en-ciel"></figure><figure class="tel"><img src="/portfolio/img/club-mobile.webp" width="640" height="1311" loading="lazy" alt="Accueil du modèle Club sur téléphone, avec barre de raccourcis"></figure></div>
<div class="more"><figure class="win"><img src="/portfolio/img/club-detail.webp" width="1440" height="860" loading="lazy" alt="Planning des cours par jour et par niveau"></figure><div><h3>Le planning de la semaine d’un coup d’œil</h3><ul><li>Cours colorés par niveau, du Shetland aux adultes</li><li>Agenda mensuel des stages et concours</li><li>Pastille « Ouvert » ou « Fermé » avec les horaires</li><li>Rubrique écurie relais pour les chevaux de passage</li></ul></div></div>
</div></section>
</div>
<style>
.g{padding-block:clamp(44px,6vw,88px)}
.g .cols{display:grid;grid-template-columns:1fr 1.4fr;gap:28px 64px}
.g p{margin-top:16px;max-width:44ch}
.g dl{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:0 36px}.g dl div{border-top:1px solid var(--line);padding-block:16px}.g dt{font-weight:700;font-size:19px}.g dd{margin:4px 0 0}
@media(max-width:860px){.g .cols{grid-template-columns:1fr}}@media(max-width:480px){.g dl{grid-template-columns:1fr}}
.end{background:#e2bd6a;color:#1b1d18;padding-block:clamp(44px,6vw,80px)}
.end .in{display:grid;grid-template-columns:1.2fr 1fr;gap:20px 56px;align-items:end}.end p{font-size:19px}
@media(max-width:760px){.end .in{grid-template-columns:1fr}}
footer{padding-block:24px 36px;font-size:14px}
</style>
<section class="g" id="gestion"><div class="in cols"><div><h2>Ensuite, vous gardez la main</h2><p>Chaque site est relié à un espace de gestion privé. Vous le mettez à jour vous-même, depuis un ordinateur ou un téléphone.</p></div>
<dl><div><dt>Photos</dt><dd>Ajout, recadrage et ordre de la galerie</dd></div><div><dt>Tarifs</dt><dd>Cours, pensions, stages et licences</dd></div><div><dt>Agenda</dt><dd>Stages, concours et fêtes du club</dd></div><div><dt>Horaires</dt><dd>Le site affiche seul si vous êtes ouvert</dd></div><div><dt>Actualités</dt><dd>Articles publiés tout de suite ou programmés</dd></div><div><dt>Adresse du site</dt><dd>Votre propre nom de domaine</dd></div></dl></div></section>
<section class="end" id="contact"><div class="in"><h2>Un modèle vous plaît ?</h2><p>Répondez simplement à l’e-mail que vous avez reçu avec son nom : Nature, Tradition ou Club. Les couleurs, les textes et les rubriques s’adaptent ensuite à votre structure.</p></div></section>
</main>
<footer class="in">Eye Design, création de sites pour le monde équestre. Les structures présentées sont des démonstrations et leurs tarifs sont donnés à titre d’exemple.</footer>
</body></html>
`
