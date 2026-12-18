#!/usr/bin/env python3
"""
Génère la page « Libraires & Partenaires » de L'AMagie à partir du catalogue
(lamagie/assets/js/catalogue-libraires.js) : le contenu essentiel des fiches
(titre, auteur, ISBN, prix, pages...) est écrit directement dans le HTML.

Usage (depuis la racine du dépôt) :
    python3 tools/build_libraires.py                 -> libraires-variante-a.html et -b.html (aperçus noindex)
    python3 tools/build_libraires.py --final A|B     -> lamagie/libraires.html (page publiée)

Après toute modification du catalogue (prix, résumé, nouvel ouvrage...), relancer ce script.
"""
import html, json, subprocess, sys, os, re, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'lamagie')
SODIS_URL = 'https://libraires-sodis.centprod.com/'

# --------------------------------------------------------------------------- données
js = """global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.CATALOGUE_LIBRAIRES));"""
DATA = json.loads(unicodedata.normalize('NFC', subprocess.check_output(['node', '-e', js, os.path.join(SITE, 'assets/js/catalogue-libraires.js')]).decode('utf8')))
OEUVRES = DATA['oeuvres']

def esc(s): return html.escape(unicodedata.normalize('NFC', str(s)), quote=True)
def both(fr, en, tag='span', cls=''):
    c = (' ' + cls) if cls else ''
    return f'<{tag} class="t-fr{c}">{esc(fr)}</{tag}><{tag} class="t-en{c}">{esc(en)}</{tag}>'
def bi(o): return both(o['fr'], o['en'])
def prix(p): return f'{p:.2f}'.replace('.', ',') + '\u00a0€'

def section_de(o):
    c = (o.get('collection') or {}).get('fr', '').lower()
    if 'lune' in c: return 'poesie'
    if c.startswith('valrêve') or c.startswith('amis-mots') or c.startswith('la mode'): return 'jeunesse'
    if c.startswith('immersion') or c.startswith('raconter'): return 'temoignages'
    return 'autres'

SECTIONS = [
    ('jeunesse', 'collection-jeunesse', '01',
     ('Littérature jeunesse', "Children's literature"),
     ('Des histoires pour découvrir, comprendre et aimer le monde animal.', 'Stories to discover, understand and love the animal world.')),
    ('poesie', 'collection-poesie', '02',
     ('De la lune à la plume', 'De la lune à la plume'),
     ("Poésie et poésie illustrée : Anouk Journo, Meichelus et auteurs accompagnés par L’AMagie.", 'Poetry and illustrated poetry: Anouk Journo, Meichelus and authors supported by L’AMagie.')),
    ('temoignages', 'collection-temoignages', '03',
     ('Témoignages et récits', 'Testimonies and narratives'),
     ('Des voix d’auteurs accompagnés par L’AMagie, pour un lectorat adulte.', 'Voices of authors supported by L’AMagie, for adult readers.')),
    ('autres', 'collection-autres', '04',
     ('Autres collections et publications', 'Other collections and publications'),
     ("D'autres univers, d'autres collections.", 'Other worlds, other collections.')),
]
CATS = [
    ('tous', 'Tous', 'All'),
    ('jeunesse', 'Littérature jeunesse', "Children's fiction"),
    ('romans-albums', 'Romans et albums', 'Novels and picture books'),
    ('animaux-nature', 'Animaux et nature', 'Animals and nature'),
    ('poesie', 'Poésie illustrée', 'Illustrated poetry'),
    ('temoignages', 'Témoignages et récits', 'Testimonies and narratives'),
    ('anglais', 'Ouvrages en anglais', 'English-language books'),
    ('nouveautes', 'Nouveautés', 'New titles'),
]
LANGUES = {'fr': ('français', 'French'), 'en': ('anglais', 'English')}

# --------------------------------------------------------------------------- images (dimensions)
def dims(o):
    from PIL import Image
    p = os.path.join(SITE, 'images/libraires', o['isbn'] + '-l.jpg')
    with Image.open(p) as im: return im.size

# --------------------------------------------------------------------------- fiches
def sel_label():
    return ('<label class="sel"><input type="checkbox" class="sel-cb" value="%s">'
            '<span class="sel-off">%s</span><span class="sel-on">%s</span></label>')

def fiche(o, i):
    w, h = dims(o)
    nom_coll = (o.get('collection') or {})
    kicker = ''
    if nom_coll:
        kicker = bi(nom_coll)
        if o.get('tome'):
            kicker += ' · ' + both('Tome %s' % o['tome'], 'Vol. %s' % o['tome'])
    sous = ''
    if o.get('sousTitre') and o['sousTitre'] != nom_coll:
        sous = '<p class="sous-titre">%s</p>' % bi(o['sousTitre'])
    aut = esc(o['auteur'])
    if o.get('illustrateur'):
        aut += ' — ' + both('illustrations de ' + o['illustrateur'], 'illustrations by ' + o['illustrateur'])
    tech = []
    if o.get('pages'): tech.append(('Pages', 'Pages', str(o['pages'])))
    if o.get('format'): tech.append(('Format', 'Format', esc(o['format'])))
    lf, le = LANGUES[o['langue']]
    tech.append(('Langue', 'Language', both(lf, le)))
    if o.get('publicConseille'): tech.append(('Public', 'Audience', bi(o['publicConseille'])))
    dl2 = ''.join('<div><dt>%s</dt><dd>%s</dd></div>' % (both(a, b), c) for a, b, c in tech)
    confirme = (o.get('verification') or {}).get('statut') == 'confirme'
    lib_sodis = both('Commander via la SODIS', 'Order via SODIS') if confirme else both('Rechercher ce titre auprès de la SODIS', 'Find this title with SODIS')
    eager = 'eager' if i < 2 else 'lazy'
    liens = ''
    if o.get('fichePublique'):
        liens += '<a href="%s">%s</a>' % (esc(o['fichePublique']), both('Fiche détaillée', 'Full page'))
    liens += '<button type="button" class="lien" data-copy="isbn" data-v="%s">%s</button>' % (o['isbn'], both('Copier l’ISBN', 'Copy ISBN'))
    liens += '<button type="button" class="lien" data-copy="lien" data-v="%s">%s</button>' % (o['id'], both('Copier le lien', 'Copy link'))
    return f'''
<article class="fiche" id="{o['id']}" data-cats="{' '.join(o['categories'])}" data-titre-fr="{esc(o['titre']['fr'])}" data-titre-en="{esc(o['titre']['en'])}" data-auteur="{esc(o['auteur'])}" data-prix="{o['prix']:.2f}">
  <div class="couv"><img src="images/libraires/{o['isbn']}-l.jpg" width="{w}" height="{h}" alt="{esc('Couverture de ' + o['titre']['fr'] + ' — ' + o['auteur'])}" loading="{eager}" decoding="async"></div>
  <div class="corps">
    {'<p class="collection">%s</p>' % kicker if kicker else ''}
    <h3>{bi(o['titre'])}</h3>
    {sous}
    <p class="auteurs">{aut}</p>
    <p class="resume">{bi(o['resume'])}</p>
    <dl class="ident"><div><dt>ISBN</dt><dd class="isbn">{o['isbn']}</dd></div><div><dt>{both('Prix public TTC', 'Retail price incl. VAT')}</dt><dd class="prix">{prix(o['prix'])}</dd></div></dl>
    <dl class="tech">{dl2}</dl>
    <p class="liens">{liens}</p>
    <p class="commande-lib">{sel_label() % (o['isbn'], both('Ajouter à ma sélection', 'Add to my selection'), both('Dans ma sélection ✓', 'In my selection ✓'))}<a class="sodis" href="{SODIS_URL}" target="_blank" rel="noopener noreferrer" data-isbn="{o['isbn']}">{lib_sodis}</a></p>
  </div>
</article>'''

def sections_html():
    out = []
    for key, sid, num, (t_fr, t_en), (d_fr, d_en) in SECTIONS:
        items = [o for o in OEUVRES if section_de(o) == key]
        if not items: continue
        idx = {o['id']: OEUVRES.index(o) for o in items}
        fs = ''.join(fiche(o, idx[o['id']]) for o in items)
        out.append(f'''
<section class="coll" id="{sid}" aria-labelledby="h-{sid}">
  <header class="ouverture">
    <div class="ouverture-texte">
      <p class="num"><span class="n">{num}</span><span class="tiret" aria-hidden="true">—</span></p>
      <h2 id="h-{sid}">{both(t_fr, t_en)}</h2>
      <p class="accroche">{both(d_fr, d_en)}</p>
    </div>
    <button type="button" class="lien sel-groupe" data-groupe="section:{sid}"><span class="sel-off">{both('Tout sélectionner', 'Select all')}</span><span class="sel-on">{both('Retirer la collection', 'Remove collection')}</span></button>
  </header>
  <div class="fiches">{fs}
  </div>
</section>''')
    return '\n'.join(out)

def selection_nature():
    rows = ''
    for o in OEUVRES:
        if 'animaux-nature' in o['categories']:
            rows += '<tr><td><a href="#%s">%s</a></td><td class="isbn">%s</td><td class="num">%s</td></tr>' % (o['id'], bi(o['titre']), o['isbn'], prix(o['prix']))
    return rows

def jsonld(canonical):
    ld = {'@context': 'https://schema.org', '@type': 'CollectionPage',
          'name': "Libraires & Partenaires – Catalogue professionnel | Éditions L’AMagie",
          'url': canonical, 'inLanguage': ['fr', 'en'],
          'isPartOf': {'@type': 'WebSite', 'name': 'L’AMagie', 'url': 'https://www.l-amagie.art/'},
          'publisher': {'@type': 'Organization', 'name': 'Éditions L’AMagie', 'url': 'https://www.l-amagie.art/'},
          'mainEntity': {'@type': 'ItemList', 'numberOfItems': len(OEUVRES), 'itemListElement': []}}
    for i, o in enumerate(OEUVRES):
        b = {'@type': 'Book', 'name': o['titre']['fr'], 'isbn': o['isbn'], 'bookFormat': 'https://schema.org/Paperback',
             'inLanguage': o['langue'], 'author': [{'@type': 'Person', 'name': n} for n in o['auteur'].split(' & ')],
             'url': canonical + '#' + o['id']}
        if o.get('pages'): b['numberOfPages'] = o['pages']
        if o.get('illustrateur'): b['illustrator'] = {'@type': 'Person', 'name': o['illustrateur']}
        ld['mainEntity']['itemListElement'].append({'@type': 'ListItem', 'position': i + 1, 'item': b})
    return json.dumps(ld, ensure_ascii=False)

# --------------------------------------------------------------------------- pied de page (repris de la page publiée)
def plan_site():
    src = open(os.path.join(SITE, 'libraires.html'), encoding='utf8').read()
    m = re.search(r'<section class="plan-site".*?</section>', src, re.S)
    return m.group(0)

# --------------------------------------------------------------------------- CSS
CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'libraires.css'), encoding='utf8').read()
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'libraires.js'), encoding='utf8').read()

# --------------------------------------------------------------------------- page
def page(variante, final=False):
    canonical = 'https://www.l-amagie.art/libraires'
    robots = '' if final else '<meta name="robots" content="noindex,follow">\n'
    filtres = ''.join('<button type="button" data-cat="%s" aria-pressed="%s">%s</button>' % (c, 'true' if c == 'tous' else 'false', both(f, e)) for c, f, e in CATS)
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="google" content="notranslate">
<meta http-equiv="Content-Language" content="fr">
{robots}<title>Libraires &amp; Partenaires – Catalogue professionnel | Éditions L'AMagie</title>
<link rel="canonical" href="{canonical}">
<meta name="description" content="Découvrez le catalogue professionnel des éditions L'AMagie, maison d'édition indépendante : littérature jeunesse, animaux, nature, poésie illustrée, commandes libraires et partenariats.">
<meta property="og:type" content="website">
<meta property="og:site_name" content="L'AMagie">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="Libraires &amp; Partenaires – Éditions L'AMagie">
<meta property="og:description" content="Catalogue professionnel, ISBN, prix publics et commandes libraires : littérature jeunesse, animaux et nature, poésie illustrée.">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="https://www.l-amagie.art/images/partage-libraires.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Un beagle et un chat en origami survolent les pages du Journal de L’AMagie">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Pinyon+Script&display=swap" rel="stylesheet">
<script type="application/ld+json">{jsonld(canonical)}</script>
<style>
{CSS}
</style>
</head>
<body class="v-{variante.lower()}">
<a class="skip" href="#catalogue"><span class="t-fr">Aller au catalogue</span><span class="t-en">Skip to the catalogue</span></a>

<header class="bandeau" role="banner">
  <div class="bandeau-haut">
    <a class="retour" href="/"><span class="t-fr">← Accueil</span><span class="t-en">← Home</span></a>
    <a class="marque" href="/" aria-label="L’AMagie — Accueil"><span class="marque-nom">L’AMagie</span><span class="marque-sous">Éditions</span></a>
    <div class="toggle-langue"><button class="lang-btn active" data-lang="fr" type="button" aria-label="Français">FR</button><button class="lang-btn" data-lang="en" type="button" aria-label="English">EN</button></div>
  </div>
  <div class="hero">
    <h1><span class="eyebrow">{both('Libraires & Partenaires', 'Booksellers & Partners')}<span class="sr"> – </span></span>{both('Catalogue professionnel', 'Professional catalogue')}</h1>
    <p class="sous-titre-page">{both('Littérature · Imaginaire · Nature · Poésie', 'Literature · Imagination · Nature · Poetry')}</p>
  </div>
  <nav class="nav-page" aria-label="Navigation de la page">
    <a href="#catalogue">{both('Le catalogue', 'The catalogue')}</a>
    <a href="#collection-jeunesse">{both('Les collections', 'Collections')}</a>
    <a href="#commander">{both('Commandes', 'Orders')}</a>
    <a href="#partenaires">{both('Partenaires', 'Partners')}</a>
    <a href="#contact">{both('Contact', 'Contact')}</a>
    <button type="button" class="nav-selection" data-ouvrir-selection>{both('Ma sélection libraire', 'My booksellers’ selection')} <span class="compte" data-compte>0</span></button>
  </nav>
</header>

<main id="main">

<section class="intro" aria-label="Présentation">
  <p class="t-fr">Maison d’édition associative et indépendante, L’AMagie accompagne des auteurs et des illustrateurs qui explorent le vivant, l’imaginaire et la poésie. Cet espace s’adresse aux libraires, aux réseaux professionnels du livre et aux lieux partenaires dont l’activité rejoint notre ligne éditoriale.</p>
  <p class="t-en">An independent, non-profit publishing house, L’AMagie supports authors and illustrators who explore the living world, the imagination and poetry. This space is for booksellers, book-trade networks and partner venues whose activity matches our editorial line.</p>
  <p class="acces-commande"><a href="#commander">{both('Commandes professionnelles : voir les modalités', 'Professional orders: how to order')}</a></p>
</section>

<div class="bandeau-journal" id="bandeau-journal" aria-hidden="true">
  <img src="/media/journal-amagie.jpg" alt="" width="1280" height="720" decoding="async">
  <span class="rejouer" aria-hidden="true">↻</span>
  <video muted playsinline preload="none" data-src="/media/journal-amagie.mp4" data-src-webm="/media/journal-amagie.webm"></video>
</div>

<section id="catalogue" class="catalogue" aria-labelledby="titre-catalogue">
  <h2 id="titre-catalogue" class="sr">{both('Catalogue', 'Catalogue')}</h2>
  <div class="barre-filtres">
    <div class="filtres" id="filtres" role="group" aria-label="Filtrer le catalogue">{filtres}</div>
    <div class="etat">
      <p class="compteur" id="compteur" aria-live="polite"></p>
      <button type="button" class="lien sel-groupe" data-groupe="visible"><span class="sel-off">{both('Sélectionner les titres affichés', 'Select the titles shown')}</span><span class="sel-on">{both('Retirer les titres affichés', 'Remove the titles shown')}</span></button>
    </div>
  </div>
{sections_html()}
  <p class="note-dispo">{both('Prix publics TTC. Disponibilité et conditions de commande : voir « Commandes professionnelles ».', 'Retail prices incl. VAT. Availability and ordering terms: see “Professional orders”.')}</p>
</section>

<section class="bloc" id="animaux-nature" aria-labelledby="titre-animaux">
  <h2 id="titre-animaux"><span class="orn" aria-hidden="true">❦</span> {both('Sélection animaux et nature', 'Animals and nature selection')}</h2>
  <p class="t-fr">Une première sélection pour les librairies animalières, naturalistes et jeunesse : romans, album et poésie illustrée autour des animaux et de la nature.</p>
  <p class="t-en">A first selection for pet, nature and children’s bookshops: novels, a picture book and illustrated poetry about animals and nature.</p>
  <table class="tableau-selection">
    <thead><tr><th scope="col">{both('Titre', 'Title')}</th><th scope="col">ISBN</th><th scope="col" class="num">{both('Prix public TTC', 'Retail price incl. VAT')}</th></tr></thead>
    <tbody>{selection_nature()}</tbody>
  </table>
  <p><button type="button" class="lien sel-groupe" data-groupe="cat:animaux-nature"><span class="sel-off">{both('Ajouter cette sélection à ma sélection libraire', 'Add this selection to my booksellers’ selection')}</span><span class="sel-on">{both('Retirer cette sélection de ma sélection libraire', 'Remove this selection from my booksellers’ selection')}</span></button></p>
</section>

<section class="bloc" id="commander" aria-labelledby="titre-commander">
  <h2 id="titre-commander"><span class="orn" aria-hidden="true">❦</span> {both('Commandes professionnelles', 'Professional orders')}</h2>
  <div class="cadre">
    <div class="t-fr">
      <p>Les ouvrages référencés auprès de la SODIS peuvent être commandés par les libraires à partir des ISBN figurant dans notre catalogue.</p>
      <p>Vous pouvez aussi vérifier la disponibilité de chaque titre et sa fiche bibliographique sur Dilicom et Électre, à partir de l’ISBN.</p>
      <p>Vous pouvez effectuer vos commandes auprès de votre interlocuteur professionnel habituel ou accéder directement à l’espace libraires de la SODIS. Depuis chaque fiche, « Rechercher ce titre auprès de la SODIS » copie l’ISBN et ouvre cet espace dans un nouvel onglet : il ne vous reste qu’à coller l’ISBN dans votre recherche. « Ma sélection libraire » permet de réunir plusieurs titres, de copier leurs ISBN ou de les télécharger.</p>
      <p>Pour toute information complémentaire, notre équipe éditoriale reste à votre disposition.</p>
      <p><a class="lien-ext" href="{SODIS_URL}" target="_blank" rel="noopener noreferrer">Accéder à l’espace professionnel SODIS</a></p>
    </div>
    <div class="t-en">
      <p>Titles listed with SODIS can be ordered by booksellers using the ISBNs shown in our catalogue.</p>
      <p>You can also check each title’s availability and bibliographic record on Dilicom and Électre, using the ISBN.</p>
      <p>You may order through your usual professional contact or go directly to SODIS’s booksellers’ area. From each title, “Find this title with SODIS” copies the ISBN and opens that area in a new tab: simply paste the ISBN into your search. “My booksellers’ selection” lets you gather several titles, copy their ISBNs or download them.</p>
      <p>Ordering from outside France may follow different arrangements: please contact us. For any further information, our editorial team is at your disposal.</p>
      <p><a class="lien-ext" href="{SODIS_URL}" target="_blank" rel="noopener noreferrer">Go to the SODIS professional area</a></p>
    </div>
  </div>
</section>

<section class="bloc" id="partenaires" aria-labelledby="titre-partenaires">
  <h2 id="titre-partenaires"><span class="orn" aria-hidden="true">❦</span> {both('Librairies, réseaux et lieux partenaires', 'Bookshops, networks and partner venues')}</h2>
  <p class="t-fr">L’AMagie souhaite tisser, pas à pas, des relations durables avec les librairies indépendantes, les réseaux professionnels du livre et les établissements dont l’activité rejoint notre ligne éditoriale : nature, animaux, poésie, art et transmission.</p>
  <p class="t-en">L’AMagie wishes to build lasting relationships, step by step, with independent bookshops, book-trade networks and establishments whose activity matches our editorial line: nature, animals, poetry, art and cultural transmission.</p>
  <p class="t-fr">Librairies spécialisées, cafés animaliers, boutiques de musées, parcs animaliers, maisons de la nature ou autres lieux de découverte et de transmission : nos publications peuvent enrichir votre offre culturelle.</p>
  <p class="t-en">Specialist bookshops, animal cafés, museum shops, animal parks, nature centres or other places of discovery and cultural transmission: our publications can enrich what you offer your visitors.</p>
  <p class="t-fr">Chaque collaboration se construit au cas par cas, dans le respect de notre fonctionnement associatif et de notre indépendance éditoriale.</p>
  <p class="t-en">Each collaboration is shaped case by case, in keeping with our non-profit way of working and our editorial independence.</p>
  <p class="t-fr">Vous souhaitez proposer nos ouvrages dans votre établissement ? Échangeons autour de votre projet.</p>
  <p class="t-en">Would you like to offer our books in your establishment? Let’s talk about your project.</p>
  <p class="rdv-action"><a class="bouton clair" href="/contact?objet=partenariat">{both('Proposer un partenariat', 'Suggest a partnership')}</a></p>
  <p class="rdv-conf">{both('Un simple message suffit : nous vous répondons personnellement, sans engagement.', 'A simple message is enough: we will reply personally, with no commitment.')}</p>
</section>

<section class="bloc" id="rencontres" aria-labelledby="titre-rencontres">
  <h2 id="titre-rencontres"><span class="orn" aria-hidden="true">❦</span> {both('Rencontrer nos auteurs', 'Meet our authors')}</h2>
  <p class="t-fr">L’AMagie souhaite développer des relations privilégiées avec les libraires et les acteurs culturels. Des rencontres, dédicaces, lectures ou animations autour de nos publications peuvent être envisagées près de Félines-Minervois (Occitanie) ou à distance, en visioconférence. Les modalités, les frais de déplacement et la rémunération de l’intervention se décident ensemble, selon les disponibilités de nos auteurs et illustrateurs.</p>
  <p class="t-en">L’AMagie wishes to build close relationships with booksellers and cultural partners. Meetings, signings, readings or events around our books can be considered near Félines-Minervois (Occitanie, France) or remotely, by video call. Arrangements, travel expenses and the fee for the appearance are decided together, depending on our authors’ and illustrators’ availability.</p>
</section>

<section class="bloc rdv" id="rendez-vous" aria-labelledby="titre-rdv">
  <div class="cadre rdv-cadre">
    <p class="rdv-surtitre">{both('L’AMagie · Relations professionnelles', 'L’AMagie · Professional relations')}</p>
    <h2 id="titre-rdv">{both('Rencontrons-nous', 'Let’s meet')}</h2>
    <p class="rdv-accroche">{both('Un temps d’échange privilégié avec notre maison d’édition.', 'A dedicated opportunity to connect with our independent publishing house.')}</p>
    <p class="rdv-texte">{both('Vous souhaitez découvrir notre catalogue, échanger sur les conditions commerciales, organiser une rencontre d’auteur ou envisager un partenariat ? Nous vous proposons un entretien gratuit de 15 à 30 minutes, en visioconférence (Cal Video, WhatsApp ou FaceTime) ou en présentiel à Félines-Minervois, sur rendez-vous et après confirmation.', 'Would you like to explore our catalogue, discuss trade terms, arrange an author event or explore a partnership? Book a complimentary 15- or 30-minute meeting via Cal Video, WhatsApp or FaceTime, or in person in Félines-Minervois, France. All appointments are subject to confirmation.')}</p>
        <p class="rdv-action"><a class="bouton clair" id="btn-rdv" href="https://cal.com/lamagie/libraires" target="_blank" rel="noopener noreferrer" aria-haspopup="dialog">{both('Prendre rendez-vous', 'Book a meeting')}<span class="sr">{both(' (s’ouvre dans un nouvel onglet)', ' (opens in a new tab)')}</span></a></p>
        <p class="rdv-conf">{both('La réservation est gérée par Cal.com, service externe : une fenêtre de réservation s’ouvre à votre demande. Votre demande sera confirmée par notre équipe.', 'Booking is handled by Cal.com, an external service: a booking window opens on request. Our team will confirm your request.')}</p>
  </div>
</section>

<section class="bloc" id="contact" aria-labelledby="titre-contact">
  <h2 id="titre-contact"><span class="orn" aria-hidden="true">❦</span> {both('Contact professionnel', 'Professional contact')}</h2>
  <div class="cadre contact">
    <address>
      <strong>Éditions L’AMagie</strong><br>
      {both('Maison d’édition associative et indépendante', 'Independent non-profit publishing house')}<br>
      Félines-Minervois – Occitanie – France<br>
      lamagieeditions@gmail.com
    </address>
    <a class="bouton" href="/contact?objet=commande">{both('Contacter les éditions L’AMagie', 'Contact L’AMagie Editions')}</a>
    <p class="rdv-conf">{both('Les informations transmises par le formulaire ne servent qu’à répondre à votre demande.', 'The information you send through the form is used only to answer your request.')}</p>
  </div>
</section>

<p class="retour-editions"><a href="/engagements-librairies">{both('Notre engagement pour les librairies indépendantes', 'Our commitment to independent bookshops')}</a></p>

</main>

{plan_site()}

<!-- Barre « Ma sélection libraire » -->
<div class="barre-selection" id="barre-selection" hidden>
  <p><strong data-compte>0</strong> <span data-mot>{both('ouvrage sélectionné', 'title selected')}</span></p>
  <button type="button" class="bouton petit" data-ouvrir-selection>{both('Préparer ma commande', 'Prepare my order')}</button>
</div>

<dialog id="panneau" class="panneau" aria-labelledby="titre-panneau">
  <div class="panneau-tete">
    <h2 id="titre-panneau">{both('Ma sélection libraire', 'My booksellers’ selection')}</h2>
    <button type="button" class="fermer" data-fermer aria-label="Fermer">✕</button>
  </div>
  <p class="vide" id="selection-vide">{both('Votre sélection est vide. Cochez « Ajouter à ma sélection » sur les fiches de votre choix.', 'Your selection is empty. Tick “Add to my selection” on the titles you want.')}</p>
  <ul class="liste-selection" id="liste-selection"></ul>
  <div class="panneau-actions" id="panneau-actions">
    <button type="button" class="bouton petit" data-act="copier">{both('Copier les références (ISBN)', 'Copy references (ISBN)')}</button>
    <button type="button" class="bouton petit clair" data-act="csv">{both('Télécharger (CSV)', 'Download (CSV)')}</button>
    <a class="bouton petit clair" href="{SODIS_URL}" target="_blank" rel="noopener noreferrer">{both('Accéder au distributeur (SODIS)', 'Go to the distributor (SODIS)')}</a>
    <button type="button" class="lien" data-act="vider">{both('Vider ma sélection', 'Clear my selection')}</button>
  </div>
  <p class="panneau-note">{both('Les ISBN sont copiés un par ligne : collez-les dans l’interface de votre distributeur ou de votre logiciel de librairie. Cette sélection reste dans votre navigateur ; aucune donnée n’est transmise à L’AMagie.', 'ISBNs are copied one per line: paste them into your distributor’s interface or your bookshop software. This selection stays in your browser; no data is sent to L’AMagie.')}</p>
</dialog>

<div class="annonce" id="annonce" role="status" aria-live="polite"></div>

<script>
{JS}
</script>
</body>
</html>
'''

if __name__ == '__main__':
    if '--final' in sys.argv:
        v = sys.argv[sys.argv.index('--final') + 1]
        contenu = page(v, final=True)   # calculé avant l'ouverture du fichier (le pied de page est lu dans l'ancienne version)
        open(os.path.join(SITE, 'libraires.html'), 'w', encoding='utf8').write(contenu)
        print('libraires.html écrit (variante %s)' % v)
    else:
        for v in 'AB':
            open(os.path.join(SITE, 'libraires-variante-%s.html' % v.lower()), 'w', encoding='utf8').write(page(v))
        print('variantes A et B écrites')
