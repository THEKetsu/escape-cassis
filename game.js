/* Fichier généré à partir de contenu.js : ne pas modifier à la main. */
window.GAME = {
  "id": "cassis-ccoi-2026-b",
  "title": "L'Inconnu de Cassis",
  "settings": {
    "salt": "cassis-ccoi-2026-x7Qp",
    "hintPenalties": [
      120,
      240,
      360
    ],
    "skipPenalty": 600,
    "stuckMinutes": 12,
    "teamPicker": false,
    "showLeaderboard": true,
    "liveLocation": true,
    "tagline": "7 équipes. 5 lieux.\nUne identité à retrouver.",
    "credits": "Créé par Quentin BENDER & Solène PACE",
    "start": {
      "photo": "images/visuels/place-baragnon.jpg",
      "text": "<p>Toutes les équipes partent du même point : la <b>Place Baragnon</b>, là où les règles ont été expliquées.</p>"
    },
    "welcomePhoto": "images/visuels/port-falaise.jpg",
    "storyPhoto": "images/visuels/port-falaise.jpg",
    "story": "<p>Il y a plusieurs années, un homme a parcouru Cassis à la recherche d'un secret.</p><p>Il voulait retrouver une saveur d'antan, liée aux souvenirs du Sud, puis la réinventer.</p><p>Au cours de son passage, il aurait laissé derrière lui des messages, des indices et des fragments.</p><p><b>Puis il a disparu.</b></p><p>Aujourd'hui, de nouvelles traces viennent d'être retrouvées. Votre mission consiste à les suivre.</p><p><b>5 lieux vous attendent.</b> Certaines découvertes vous permettront d'avancer. D'autres pourront sembler inutiles.</p><p class=\"keep\">CONSERVEZ TOUT CE QUE VOUS TROUVEZ.</p><p class=\"quote\">Retenez une chose : un secret n'est jamais confié à une seule personne.</p>",
    "rules": [
      {
        "title": "RESTEZ EN ÉQUIPE",
        "text": "Votre équipe doit rester ensemble pendant tout le parcours."
      },
      {
        "title": "UN SEUL TÉLÉPHONE",
        "text": "Utilisez un seul appareil pour suivre la mission."
      },
      {
        "title": "OBSERVEZ AUTOUR DE VOUS",
        "text": "La majorité des réponses se trouvent directement sur le terrain."
      },
      {
        "title": "SUIVEZ VOTRE PARCOURS",
        "text": "Ne rejoignez jamais un lieu qui ne vous a pas été indiqué."
      },
      {
        "title": "GARDEZ VOS RÉPONSES POUR VOUS",
        "text": "Les autres équipes suivent des parcours différents."
      },
      {
        "title": "UTILISEZ LES INDICES SI NÉCESSAIRE",
        "text": "Ne restez pas bloqués inutilement."
      },
      {
        "title": "CONSERVEZ TOUT CE QUE VOUS RECEVEZ",
        "text": "Une carte ou une enveloppe peut avoir de l'importance plus tard."
      }
    ],
    "emergency": {
      "name": "Solène",
      "phone": "+33751617623",
      "label": "07 51 61 76 23"
    },
    "rulesNote": "Un souci ou un blocage ?<br>Écrivez à l'organisation avec le bouton de chat,<br>ou appelez Solène au <a href=\"tel:+33751617623\"><b>07 51 61 76 23</b></a>.",
    "masterHash": "81312da3803d5e13"
  },
  "teams": {
    "E1": {
      "name": "Équipe 1",
      "circuit": [
        1,
        6,
        2,
        3,
        4,
        5
      ],
      "variant": {
        "1": "A",
        "2": "B",
        "3": "A",
        "4": "A",
        "5": "A",
        "6": "A"
      }
    },
    "E2": {
      "name": "Équipe 2",
      "circuit": [
        1,
        3,
        4,
        5,
        6,
        2
      ],
      "variant": {
        "1": "B",
        "2": "A",
        "3": "A",
        "4": "A",
        "5": "A",
        "6": "A"
      }
    },
    "E3": {
      "name": "Équipe 3",
      "circuit": [
        2,
        3,
        5,
        6,
        4,
        1
      ],
      "variant": {
        "1": "A",
        "2": "B",
        "3": "B",
        "4": "C",
        "5": "A",
        "6": "A"
      }
    },
    "E4": {
      "name": "Équipe 4",
      "circuit": [
        2,
        4,
        3,
        5,
        6,
        1
      ],
      "variant": {
        "1": "B",
        "2": "A",
        "3": "B",
        "4": "A",
        "5": "B",
        "6": "B"
      }
    },
    "E5": {
      "name": "Équipe 5",
      "circuit": [
        3,
        4,
        5,
        6,
        1,
        2
      ],
      "variant": {
        "1": "A",
        "2": "B",
        "3": "A",
        "4": "C",
        "5": "B",
        "6": "B"
      }
    },
    "E6": {
      "name": "Équipe 6",
      "circuit": [
        4,
        1,
        6,
        2,
        3,
        5
      ],
      "variant": {
        "1": "A",
        "2": "B",
        "3": "B",
        "4": "B",
        "5": "B",
        "6": "A"
      }
    },
    "E7": {
      "name": "Équipe 7",
      "circuit": [
        5,
        6,
        2,
        4,
        1,
        3
      ],
      "variant": {
        "1": "B",
        "2": "A",
        "3": "A",
        "4": "B",
        "5": "A",
        "6": "B"
      }
    }
  },
  "zones": {
    "1": {
      "name": "Place Baragnon",
      "photo": "images/visuels/place-baragnon.jpg",
      "lat": 43.21427,
      "lng": 5.5396,
      "where": "la Place Baragnon",
      "lastSuccess": {
        "title": "✅ DESTINATION IDENTIFIÉE",
        "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">TERRAIN DE PÉTANQUE</p>"
      },
      "A": [
        {
          "type": "number",
          "title": "Mission {{zone}} — La clé de pierre",
          "photo": "images/visuels/place-baragnon.jpg",
          "text": "<p>Votre mission commence sur la <b>Place Baragnon</b>.</p><p>Quelque part autour de vous, un monument conserve une information essentielle.</p><p>Observez attentivement la place et retrouvez le monument portant une date gravée en chiffres romains. Lorsque vous l'avez trouvée, convertissez cette date en chiffres arabes.</p><p><b>Quelle année avez-vous trouvée ?</b></p>",
          "wrong": "Ce n'est pas la bonne année.<br>Observez bien les monuments présents sur la place. Vous cherchez une date gravée en chiffres romains.<br>Réessayez.",
          "hints": [
            "Vous cherchez un monument en pierre sur la Place Baragnon.",
            "Approchez-vous de la fontaine Baragnon.<br>Une date y est gravée.",
            "Rappel : M = 1000, D = 500, C = 100, L = 50, X = 10, V = 5, I = 1."
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">1911</p><p>Mais cette date n'est pas votre destination.<br>Elle cache une clé.</p>"
          },
          "h": [
            "69dc82a50df57076"
          ]
        },
        {
          "type": "number",
          "title": "La clé",
          "text": "<p>Additionnez les quatre chiffres de l'année :</p><p class=\"big-code\">1 + 9 + 1 + 1 = ?</p><p>Entrez votre résultat.</p>",
          "wrong": "La clé n'est pas correcte.<br>Reprenez les quatre chiffres de l'année trouvée et additionnez-les : 1 + 9 + 1 + 1",
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Votre clé est :</p><p class=\"big-code\">12</p>"
          },
          "h": [
            "880b2e4ec3b20ca0"
          ]
        },
        {
          "type": "text",
          "title": "Le message crypté",
          "text": "<p>Un message a été intercepté.</p><p class=\"big-code\">BADF PQ OMEEUE</p><p>Il a été chiffré à l'aide d'un <b>code César</b>.</p><p>Décryptez maintenant le message.</p><p><b>Quelle destination obtenez-vous ?</b></p>",
          "wrong": "Votre clé est bien 12. Pour chaque lettre du message, comptez 12 lettres en arrière dans l'alphabet.<br>Essayez de nouveau.",
          "hints": [
            "Commencez par le premier mot : <b>BADF</b><br>Avec une clé de 12 : B → P",
            "Le premier mot décrypté est : <b>PORT</b>",
            "Le message complet comporte trois mots :<p class=\"big-code\">_ _ _ _ &nbsp; _ _ &nbsp; _ _ _ _ _ _</p>"
          ],
          "after": {
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Un dernier message a été intercepté.</p><p class=\"big-code\">FQDDMUZ PQ BQFMZCGQ</p><p>Il a été chiffré à l'aide d'un <b>code César</b>, avec la même clé.</p><p>Décryptez maintenant le message.</p><p><b>Quelle destination obtenez-vous ?</b></p>",
              "wrong": "Votre clé est bien 12. Pour chaque lettre du message, comptez 12 lettres en arrière dans l'alphabet.<br>Essayez de nouveau.",
              "hints": [
                "Commencez par le premier mot : <b>FQDDMUZ</b><br>Avec une clé de 12 : F → T",
                "Le premier mot décrypté est : <b>TERRAIN</b>",
                "Le message complet comporte trois mots :<p class=\"big-code\">_ _ _ _ _ _ _ &nbsp; _ _ &nbsp; _ _ _ _ _ _ _ _</p>"
              ],
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "success": {
            "title": "✅ DESTINATION IDENTIFIÉE",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">PORT DE CASSIS</p><p>Votre prochaine destination est le <b>Port de Cassis</b>.<br>Rendez-vous sur place pour poursuivre votre mission.</p>",
            "photo": "images/visuels/port-falaise.jpg",
            "button": "Continuer la mission"
          },
          "h": [
            "8d24517e0969ae5b",
            "60301863596af296",
            "2806ba3f9393a056"
          ]
        }
      ],
      "B": [
        {
          "type": "text",
          "title": "Mission {{zone}} — Le message du musée",
          "photo": "images/visuels/place-baragnon.jpg",
          "text": "<p>Sur la <b>Place Baragnon</b> se trouve un lieu consacré à la mémoire de Cassis.</p><p>Retrouvez-le.</p><p>Observez ensuite les trois mots inscrits au-dessus de son entrée. Gardez uniquement la première lettre de chaque mot.</p><p><b>Quelles initiales obtenez-vous ?</b></p>",
          "wrong": "Ce ne sont pas les bonnes initiales.<br>Cherchez le lieu qui conserve la mémoire de Cassis et observez attentivement l'inscription située au-dessus de l'entrée.",
          "hints": [
            "Vous cherchez le Musée de Cassis.",
            "L'inscription au-dessus de l'entrée est composée de trois mots :<br><b>MUSÉE DE CASSIS</b>"
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">M – D – C</p><p>Ces lettres cachent une clé.</p>"
          },
          "h": [
            "3de2bcff16faf9d0"
          ]
        },
        {
          "type": "number",
          "title": "Transformer les lettres",
          "text": "<p>Transformez maintenant chaque lettre selon sa position dans l'alphabet :</p><p>A = 1<br>B = 2<br>C = 3<br>…</p><p>Puis effectuez l'opération suivante :</p><p class=\"big-code\">M − D − C</p><p><b>Quelle clé obtenez-vous ?</b></p>",
          "wrong": "La clé n'est pas correcte.<br>Rappelez-vous :<br>M = 13<br>D = 4<br>C = 3<br>Effectuez ensuite : 13 − 4 − 3",
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Votre clé est :</p><p class=\"big-code\">6</p>"
          },
          "h": [
            "a03f6d2f77062b5c"
          ]
        },
        {
          "type": "text",
          "title": "Le message crypté",
          "text": "<p>Un nouveau message a été intercepté :</p><p class=\"big-code\">YGOTZ SOINKR</p><p>Il a été chiffré à l'aide d'un <b>code César</b>.</p><p>Décryptez maintenant le message.</p><p><b>Quelle destination obtenez-vous ?</b></p>",
          "wrong": "Votre clé est bien 6. Pour chaque lettre du message, reculez de 6 positions dans l'alphabet.<br>Essayez de nouveau.",
          "hints": [
            "Commencez par la première lettre :<br>Y → S",
            "Le message complet comporte deux mots :<p class=\"big-code\">_ _ _ _ _ &nbsp; _ _ _ _ _ _</p>"
          ],
          "after": {
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Un dernier message a été intercepté :</p><p class=\"big-code\">ZKXXGOT JK VKZGTWAK</p><p>Il a été chiffré à l'aide d'un <b>code César</b>, avec la même clé.</p><p>Décryptez maintenant le message.</p><p><b>Quelle destination obtenez-vous ?</b></p>",
              "wrong": "Votre clé est bien 6. Pour chaque lettre du message, reculez de 6 positions dans l'alphabet.<br>Essayez de nouveau.",
              "hints": [
                "Commencez par la première lettre :<br>Z → T",
                "Le message complet comporte trois mots :<p class=\"big-code\">_ _ _ _ _ _ _ &nbsp; _ _ &nbsp; _ _ _ _ _ _ _ _</p>"
              ],
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "success": {
            "title": "✅ DESTINATION IDENTIFIÉE",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">SAINT-MICHEL</p><p>Votre prochaine destination est :<br><b>L'ÉGLISE SAINT-MICHEL</b></p><p>Rendez-vous sur place pour poursuivre votre mission.</p>",
            "photo": "images/visuels/eglise-saint-michel.jpg",
            "button": "Continuer la mission"
          },
          "h": [
            "662a402ef8d1b1c9",
            "662a402ef8d1b1c9",
            "662a402ef8d1b1c9",
            "82f5225885538351",
            "82f5225885538351",
            "82f5225885538351",
            "82f5225885538351",
            "5383263578a876cb"
          ]
        }
      ]
    },
    "2": {
      "name": "Port de Cassis",
      "photo": "images/visuels/port-falaise.jpg",
      "lat": 43.21447,
      "lng": 5.5387,
      "where": "le Port de Cassis",
      "lastSuccess": {
        "title": "✅ DESTINATION IDENTIFIÉE",
        "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">TERRAIN DE PÉTANQUE</p>"
      },
      "A": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Le bon point de vue",
          "photo": "images/fond-port.jpg",
          "text": "<p>Sur le port se trouve quelqu'un qui veille sur Cassis sans jamais quitter sa place.</p><p>Il est de pierre et se tient face au paysage.</p><p><b>Retrouvez Calendal.</b></p><p>Lorsque vous pensez l'avoir trouvé, poursuivez la mission.</p>",
          "button": "J'ai trouvé Calendal"
        },
        {
          "type": "image-choice",
          "title": "Observation",
          "text": "<p><b>ÉTAPE VALIDÉE</b> : Calendal est identifié.</p><p>Placez-vous <b>dans le même sens que Calendal</b> et regardez <b>là où il regarde</b>.</p><p>Parmi les 4 propositions visuelles, une seule correspond exactement à ce qu'il a devant lui.</p><p><b>Laquelle est correcte ?</b></p>",
          "options": [
            {
              "img": "images/port-photo-a.jpg",
              "label": "A"
            },
            {
              "img": "images/port-photo-b.jpg",
              "label": "B"
            },
            {
              "img": "images/port-photo-c.jpg",
              "label": "C"
            },
            {
              "img": "images/port-photo-d.jpg",
              "label": "D"
            }
          ],
          "wrong": "Ne vous fiez pas à votre mémoire.<br>Placez-vous réellement dans le même sens que Calendal, regardez là où il regarde et comparez avec les propositions.<br>Réessayez.",
          "hints": [
            "Ne vous placez pas face à lui.<br>Placez-vous comme lui, en regardant dans la même direction."
          ],
          "success": {
            "title": "✅ ÉTAPE VALIDÉE",
            "text": "<p>Vous avez correctement observé Cassis depuis la position de Calendal.</p>"
          },
          "h": [
            "ec42678625eb75f3"
          ]
        },
        {
          "type": "text",
          "title": "Destination mystère",
          "text": "<p>Votre prochaine destination se trouve dans le vieux Cassis, rue Saint-Clair.</p><p>Depuis 1851, une maison de parfum y met en flacon les senteurs de la ville. Son nom sonne comme celui d'un parfum… qui porterait le nom de Cassis.</p><p><b>Quel lieu devez-vous rejoindre ?</b></p>",
          "wrong": "Cherchez une boutique de parfums du vieux Cassis.<br>Son nom contient le mot : <b>EAU</b>",
          "after": {
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Votre prochaine destination est la <b>dernière</b> de votre parcours.</p><p>Sur le port, on s'y retrouve pour jouer en lançant des boules.</p><p><b>Quel lieu devez-vous rejoindre ?</b></p>",
              "wrong": "Cherchez un lieu du port où l'on joue avec des boules.<br>Son nom contient le mot : <b>PÉTANQUE</b>",
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "success": {
            "title": "✅ DESTINATION IDENTIFIÉE",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">L'EAU DE CASSIS</p><p>Rendez-vous à la boutique <b>L'Eau de Cassis</b>, rue Saint-Clair, pour poursuivre votre mission.</p>",
            "photo": "images/visuels/boutique-facade-1.jpg",
            "button": "Continuer la mission"
          },
          "h": [
            "5ffa8164a6096010",
            "72bc69912977e617",
            "77d177f224ac369c",
            "8da9a3e5b218c30f"
          ]
        }
      ],
      "B": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Les trois témoins",
          "photo": "images/fond-phare.jpg",
          "text": "<p>Sur le port de Cassis se trouve un tribunal un peu particulier.</p><p>On n'y jugeait ni vols, ni crimes, ni délits.</p><p><b>Votre première mission est de retrouver ce bâtiment.</b></p><p>Lorsque vous pensez l'avoir identifié, observez attentivement sa façade et ses alentours.</p>",
          "button": "Nous pensons être au bon endroit"
        },
        {
          "type": "multi",
          "title": "Les trois témoins",
          "photo": "images/visuels/prudhomie.jpg",
          "text": "<p><b>✅ ÉTAPE VALIDÉE</b> : le lieu est identifié.</p><p>Trois noms vous sont proposés :</p><p class=\"big-code\">SAINT-PIERRE<br>FRÉDÉRIC MISTRAL<br>SAINT-MICHEL</p><p>Deux d'entre eux sont directement liés au lieu devant vous. Le troisième ne l'est pas.</p><p>Observez attentivement le bâtiment et les éléments visibles autour de vous.</p><p><b>Quels sont les deux noms liés à ce lieu ?</b></p>",
          "options": [
            "SAINT-PIERRE",
            "FRÉDÉRIC MISTRAL",
            "SAINT-MICHEL"
          ],
          "count": 2,
          "wrong": "Ne cherchez pas une réponse sur Internet.<br>Tout ce dont vous avez besoin se trouve devant vous.<br>Observez la façade, la niche et les inscriptions visibles autour du bâtiment.<br>Réessayez.",
          "hints": [
            "Regardez aussi les plaques ou inscriptions présentes près du bâtiment."
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">SAINT-PIERRE<br>et<br>FRÉDÉRIC MISTRAL</p>"
          },
          "h": [
            "e9fffc56134747ca"
          ]
        },
        {
          "type": "text",
          "title": "La déduction",
          "text": "<p>Il reste maintenant un seul nom :</p><p class=\"big-code\">SAINT-MICHEL</p><p>Ce nom n'était pas là par hasard.<br>Il vous donne un indice sur votre prochaine destination.</p><p><b>Quel lieu devez-vous rejoindre ?</b></p>",
          "wrong": "Ce lieu n'est pas votre « prochaine » destination.<br>Reprenez la liste initiale :<br>Saint-Pierre, Frédéric Mistral, Saint-Michel<br>Vous avez déjà identifié les deux premiers.<br>Quel nom reste-t-il ?",
          "after": {
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Vous avez identifié les deux témoins : <b>Saint-Pierre</b>, le patron des pêcheurs, et <b>Frédéric Mistral</b>, le poète de la Provence.</p><p>Le troisième nom, Saint-Michel, vous l'avez déjà rencontré : votre parcours touche à sa fin.</p><p>Il vous reste à rejoindre l'endroit du port où l'on se retrouve pour un jeu provençal né en 1907 tout près d'ici, à La Ciotat, et que l'on joue « les pieds tanqués ».</p><p><b>Quel lieu devez-vous rejoindre ?</b></p>",
              "wrong": "« Pieds tanqués » : c'est l'origine du nom de ce jeu de boules.<br>Où y joue-t-on sur le port ?",
              "hints": [
                "Ce jeu se joue avec des boules en métal et un cochonnet.",
                "Son nom vient du provençal « pèd tanca » : les pieds joints."
              ],
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "success": {
            "title": "✅ DESTINATION IDENTIFIÉE",
            "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">L'ÉGLISE SAINT-MICHEL</p><p>Rendez-vous à l'<b>église Saint-Michel</b> pour poursuivre votre mission.</p>",
            "photo": "images/visuels/eglise-saint-michel.jpg",
            "button": "Continuer la mission"
          },
          "h": [
            "662a402ef8d1b1c9",
            "662a402ef8d1b1c9",
            "662a402ef8d1b1c9",
            "82f5225885538351",
            "82f5225885538351",
            "82f5225885538351",
            "82f5225885538351",
            "5383263578a876cb"
          ]
        }
      ]
    },
    "3": {
      "name": "Église Saint-Michel",
      "photo": "images/visuels/eglise-saint-michel.jpg",
      "lat": 43.21583,
      "lng": 5.53789,
      "where": "l'église Saint-Michel",
      "lastSuccess": {
        "title": "✅ DESTINATION IDENTIFIÉE",
        "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">TERRAIN DE PÉTANQUE</p>"
      },
      "A": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Le chemin architectural",
          "photo": "images/visuels/eglise-saint-michel.jpg",
          "text": "<p>Vous êtes devant l'<b>église Saint-Michel</b>.</p><p>Votre prochaine destination est cachée dans son architecture.</p><p>Observez attentivement la façade : plusieurs éléments de l'architecture vont vous servir.</p><p>Une fois que vous les avez repérés, déterminez dans quel ordre ils se lisent sur le bâtiment.</p>",
          "button": "J'ai observé la façade"
        },
        {
          "type": "order",
          "title": "Trouver l'ordre",
          "text": "<p>Vous avez devant vous cinq repères architecturaux.</p><p><b>Rangez-les dans l'ordre où ils apparaissent sur la façade de l'église, du sol au ciel.</b></p>",
          "options": [
            "OCULUS",
            "CLOCHER / HORLOGE",
            "PORTAIL",
            "CROIX",
            "BAIES JUMELLES"
          ],
          "wrong": "Regardez de nouveau la façade.<br>Commencez par l'axe principal de l'église, du bas vers le haut.<br>Le clocher est un élément latéral : il vient en dernier.<br>Réessayez.",
          "hints": [
            "Commencez tout en bas de la façade.",
            "Le portail est le premier élément.",
            "Le clocher / l'horloge constitue le dernier repère."
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Vous connaissez maintenant l'ordre des repères.</p><p>Utilisez-le pour résoudre la grille.</p>"
          },
          "h": [
            "084b5037ddce5191"
          ]
        },
        {
          "type": "zip",
          "title": "Le Zip",
          "text": "<p>Vous devez tracer <b>un seul chemin continu</b>.</p><p>Votre chemin doit :</p><ul><li>se déplacer uniquement horizontalement ou verticalement</li><li>passer par les <b>49 cases</b>, chacune exactement une fois</li><li>ne jamais revenir sur une case déjà utilisée</li><li>traverser les <b>lettres</b> dans l'ordre du mot à trouver</li><li>traverser les cinq pictogrammes dans cet ordre :<br><b>PORTAIL → BAIES → OCULUS → CROIX → CLOCHER</b></li></ul><p>Faites glisser votre doigt de case en case, <b>en partant du portail</b>. Les <b>lettres rencontrées</b> s'affichent sous la grille.</p>",
          "zip": {
            "size": 7,
            "marks": [
              {
                "at": [
                  3,
                  3
                ],
                "icon": "portail"
              },
              {
                "at": [
                  3,
                  4
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  3,
                  6
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  6,
                  6
                ],
                "icon": "baies"
              },
              {
                "at": [
                  6,
                  4
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  5,
                  5
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  4,
                  2
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  2,
                  2
                ],
                "icon": "oculus"
              },
              {
                "at": [
                  1,
                  4
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  0,
                  5
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  0,
                  1
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  0,
                  0
                ],
                "icon": "croix"
              },
              {
                "at": [
                  2,
                  0
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  4,
                  0
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  5,
                  1
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  6,
                  2
                ],
                "icon": "clocher"
              }
            ],
            "walls": [],
            "letters": [
              ".S...A.",
              "....C..",
              "S......",
              "....E.A",
              "I.E....",
              ".S...D.",
              "....U.."
            ]
          },
          "after": {
            "final": {
              "zip": {
                "size": 7,
                "marks": [
                  {
                    "at": [
                      1,
                      3
                    ],
                    "icon": "portail"
                  },
                  {
                    "at": [
                      1,
                      2
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      2,
                      2
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      0,
                      0
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      1,
                      0
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      2,
                      0
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      3,
                      0
                    ],
                    "icon": "baies"
                  },
                  {
                    "at": [
                      3,
                      2
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      4,
                      2
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      6,
                      3
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      5,
                      3
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      6,
                      4
                    ],
                    "icon": "oculus"
                  },
                  {
                    "at": [
                      5,
                      6
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      2,
                      6
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      0,
                      6
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      0,
                      5
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      0,
                      4
                    ],
                    "icon": "croix"
                  },
                  {
                    "at": [
                      2,
                      3
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      3,
                      3
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      3,
                      4
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      3,
                      5
                    ],
                    "icon": "lettre"
                  },
                  {
                    "at": [
                      5,
                      5
                    ],
                    "icon": "clocher"
                  }
                ],
                "walls": [],
                "letters": [
                  "R....AT",
                  "R.T....",
                  "A.EN..E",
                  "..IQUE.",
                  "..N....",
                  "...E..P",
                  "...D..."
                ]
              }
            }
          },
          "hints": [
            "Votre objectif n'est pas seulement de relier les cinq repères.<br>Toutes les cases doivent être utilisées.",
            "Avant de tracer une longue ligne, vérifiez que vous ne créez pas une zone impossible à rejoindre plus tard.",
            "Les lettres se traversent dans l'ordre du mot à trouver : devinez-le pour savoir où aller.",
            "Vous devez arriver au clocher / horloge seulement après avoir parcouru les quatre autres repères."
          ]
        },
        {
          "type": "text",
          "title": "Destination révélée",
          "text": "<p>Lorsque le chemin est terminé, lisez les lettres dans l'ordre où vous les avez rencontrées.</p><p>Elles forment le nom de votre prochaine destination.</p><p><b>Quelle destination avez-vous trouvée ?</b></p>",
          "wrong": "Vérifiez votre chemin.<br>Si le Zip est correctement résolu, les lettres doivent former un lieu de Cassis.",
          "after": {
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Lorsque le chemin est terminé, lisez les lettres dans l'ordre où vous les avez rencontrées.</p><p>Elles forment le nom de votre <b>dernière</b> destination.</p><p><b>Quelle destination avez-vous trouvée ?</b></p>",
              "wrong": "Vérifiez votre chemin.<br>Si le Zip est correctement résolu, les lettres forment le lieu de la finale.",
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "success": {
            "title": "✅ DESTINATION IDENTIFIÉE",
            "text": "<p>Votre chemin a révélé :</p><p class=\"big-code\">EAU DE CASSIS</p><p>Rendez-vous à la boutique <b>L'Eau de Cassis</b>, rue Saint-Clair, pour poursuivre votre mission.</p>",
            "button": "Continuer la mission"
          },
          "h": [
            "5ffa8164a6096010",
            "72bc69912977e617",
            "77d177f224ac369c",
            "8da9a3e5b218c30f"
          ]
        }
      ],
      "B": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Le second chemin",
          "photo": "images/visuels/eglise-saint-michel.jpg",
          "text": "<p>Vous êtes devant l'<b>église Saint-Michel</b>.</p><p>Votre prochaine destination est elle aussi dissimulée dans son architecture.</p><p>Observez attentivement la façade : plusieurs éléments de l'architecture vont, ici aussi, vous servir.</p><p>Votre première mission est de déterminer leur ordre.</p>",
          "button": "J'ai observé la façade"
        },
        {
          "type": "order",
          "title": "Trouver l'ordre",
          "text": "<p>Vous avez devant vous cinq repères architecturaux.</p><p><b>Rangez-les dans l'ordre où ils apparaissent sur la façade de l'église, du sol au ciel.</b></p>",
          "options": [
            "OCULUS",
            "CLOCHER / HORLOGE",
            "PORTAIL",
            "CROIX",
            "BAIES JUMELLES"
          ],
          "wrong": "Ne cherchez pas l'ordre dans la grille.<br>Il se trouve directement sur l'église devant vous.<br>Observez la façade du bas vers le haut.",
          "hints": [
            "Rangez-les dans l'ordre où on les rencontre en parcourant la façade <b>du bas vers le haut</b>. Le clocher, sur le côté, vient en dernier.",
            "Commencez par le portail."
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Une nouvelle grille vous attend.</p><p>Les règles restent les mêmes.</p>"
          },
          "h": [
            "084b5037ddce5191"
          ]
        },
        {
          "type": "zip",
          "title": "Le Zip",
          "text": "<p>Vous devez tracer <b>un seul chemin continu</b>.</p><p>Votre chemin doit :</p><ul><li>se déplacer uniquement horizontalement ou verticalement</li><li>passer par les <b>49 cases</b>, chacune exactement une fois</li><li>ne jamais revenir sur une case déjà utilisée</li><li>traverser les <b>lettres</b> dans l'ordre du mot à trouver</li><li>traverser les cinq pictogrammes dans cet ordre :<br><b>PORTAIL → BAIES → OCULUS → CROIX → CLOCHER</b></li></ul><p>Faites glisser votre doigt de case en case, <b>en partant du portail</b>. Les <b>lettres rencontrées</b> s'affichent sous la grille.</p>",
          "zip": {
            "size": 7,
            "marks": [
              {
                "at": [
                  1,
                  1
                ],
                "icon": "portail"
              },
              {
                "at": [
                  0,
                  0
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  0,
                  2
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  2,
                  1
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  3,
                  1
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  3,
                  2
                ],
                "icon": "baies"
              },
              {
                "at": [
                  4,
                  4
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  4,
                  1
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  6,
                  0
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  5,
                  2
                ],
                "icon": "oculus"
              },
              {
                "at": [
                  6,
                  2
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  5,
                  4
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  6,
                  6
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  4,
                  5
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  3,
                  6
                ],
                "icon": "croix"
              },
              {
                "at": [
                  2,
                  5
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  0,
                  6
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  1,
                  4
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  1,
                  3
                ],
                "icon": "lettre"
              },
              {
                "at": [
                  0,
                  4
                ],
                "icon": "clocher"
              }
            ],
            "walls": [],
            "letters": [
              "M.A...O",
              "...EP..",
              ".I...R.",
              ".S.....",
              ".N..OU.",
              "....L..",
              "D.E...E"
            ]
          },
          "hints": [
            "Commencez par identifier les cases ou passages qui offrent très peu d'options.",
            "Attention aux zones que vous risquez d'enfermer trop tôt.",
            "Les cinq repères donnent l'ordre général, mais toutes les cases doivent être parcourues.",
            "Si votre chemin arrive au clocher alors qu'il reste des cases libres, votre parcours est incorrect."
          ]
        },
        {
          "type": "text",
          "title": "Destination révélée",
          "text": "<p><b>Avec les lettres que vous avez rencontrées, quelle est votre prochaine destination ?</b></p>",
          "wrong": "Vérifiez que votre parcours passe bien par les 49 cases et que vous avez relevé les lettres dans le bon ordre.",
          "success": {
            "title": "✅ DESTINATION IDENTIFIÉE",
            "text": "<p>Votre chemin a révélé :</p><p class=\"big-code\">MAISON DE L'EUROPE</p><p>Rendez-vous à la <b>Maison de l'Europe</b> pour poursuivre votre mission.</p>",
            "button": "Continuer la mission"
          },
          "h": [
            "deb8859d398c5ad7",
            "deb8859d398c5ad7",
            "deb8859d398c5ad7",
            "51f77dbd615a088b"
          ]
        }
      ]
    },
    "4": {
      "name": "L'Eau de Cassis",
      "photo": "images/visuels/boutique-facade-1.jpg",
      "lat": 43.21505,
      "lng": 5.53638,
      "where": "La boutique & musée : L'Eau de Cassis, rue Saint-Clair",
      "lastSuccess": {
        "title": "✅ FRAGMENT RÉCUPÉRÉ",
        "text": "<p>Votre enveloppe contient :</p><div class=\"env-list\"><div class=\"env-item\"><span>📍</span><div><b>Votre prochaine destination</b></div></div><div class=\"env-item keep\"><span>🃏</span><div><b>Une carte mystère</b></div></div></div><p class=\"mission-alert\">GARDEZ CETTE CARTE PRÉCIEUSEMENT.</p><p>Elle pourrait vous servir à tout moment.<br>Ne la montrez pas aux autres équipes.</p>",
        "button": "CONTINUER"
      },
      "A": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Une nouvelle trace",
          "photo": "images/visuels/ruelle-bougainvilliers.jpg",
          "text": "<p>Votre parcours vous conduit vers une étape différente.</p><p>Ici, aucun chiffre à décoder.<br>Aucune façade à analyser.</p><p>Pour continuer, vous allez devoir faire confiance à un autre sens : <b>votre odorat.</b></p><p>Dirigez-vous vers un endroit qui suscite les sens, rue Saint-Clair.</p><p>Lorsque vous arrivez sur place, entrez dans la boutique et indiquez simplement votre numéro d'équipe : <b>équipe {{numero}}</b>.</p>",
          "button": "NOUS SOMMES ARRIVÉS"
        },
        {
          "type": "info",
          "title": "Épreuve olfactive",
          "photo": "images/visuels/boutique-interieur.jpg",
          "text": "<p>Un parfum va vous être présenté.</p><p>Ne cherchez pas son nom.<br>Ne cherchez pas à deviner sa destination.</p><p>Concentrez-vous uniquement sur ce que vous percevez.</p><p>Votre objectif : <b>identifier au moins 2 notes olfactives.</b></p><p>Discutez entre vous, comparez vos ressentis et saisissez les notes que vous pensez reconnaître.</p>",
          "button": "SAISIR NOS RÉPONSES"
        },
        {
          "type": "text",
          "title": "Vos réponses",
          "text": "<p><b>Quelles notes avez-vous reconnues ?</b></p><p>Entrez-les <b>une par une</b> : il vous en faut deux.</p>",
          "oneByOne": true,
          "atLeast": 2,
          "wrong": "<p>Vous n'avez pas encore identifié suffisamment de notes correctes.</p><p>Reprenez le parfum.<br>Concentrez-vous sur les premières sensations, puis sur ce qui reste après quelques secondes.</p><p>Échangez entre vous et réessayez.</p>",
          "gh": [
            [
              "53ff32eaedcb23cc"
            ],
            [
              "96e2cf4cfb19e455",
              "5391e2a816819c83",
              "490b2e7be8a26cf6",
              "c0f639eb9205b9cf"
            ],
            [
              "b37371bf44985e9f",
              "4e0b5e63e80a0e47"
            ],
            [
              "d89a79cc93e7689b",
              "8c20efa3eba28982"
            ],
            [
              "3da519297da94ede",
              "e53004c101dbbe9e"
            ],
            [
              "52f12fa690113188",
              "05351632422bebd4",
              "227f4e760f565999"
            ]
          ]
        },
        {
          "type": "info",
          "title": "✅ ÉPREUVE VALIDÉE",
          "photo": "images/visuels/boutique-facade-2.jpg",
          "text": "<p>Vous avez correctement identifié au moins deux notes du parfum.</p><p class=\"envelope-line\">✉️ Enveloppe à remettre : <b>{{equipe}}</b></p><p><b>Présentez maintenant cet écran à la personne de la boutique.</b><br>Elle vous remettra l'enveloppe de votre équipe.</p>",
          "button": "ENVELOPPE RÉCUPÉRÉE",
          "success": {
            "title": "✅ NOUVELLE TRACE RÉCUPÉRÉE",
            "text": "<p>Votre enveloppe contient deux éléments.</p><p>L'un vous permettra de poursuivre votre parcours.<br>L'autre pourrait sembler inutile pour l'instant.</p><p class=\"mission-alert\">CONSERVEZ TOUT.</p><p>Vous comprendrez peut-être plus tard pourquoi cet élément vous a été confié.</p>",
            "button": "POURSUIVRE LA MISSION"
          }
        }
      ],
      "B": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Une nouvelle trace",
          "photo": "images/visuels/ruelle-bougainvilliers.jpg",
          "text": "<p>Votre parcours vous conduit vers une étape différente.</p><p>Ici, aucun chiffre à décoder.<br>Aucune façade à analyser.</p><p>Pour continuer, vous allez devoir faire confiance à un autre sens : <b>votre odorat.</b></p><p>Dirigez-vous vers un endroit qui suscite les sens, rue Saint-Clair.</p><p>Lorsque vous arrivez sur place, entrez dans la boutique et indiquez simplement votre numéro d'équipe : <b>équipe {{numero}}</b>.</p>",
          "button": "NOUS SOMMES ARRIVÉS"
        },
        {
          "type": "info",
          "title": "Épreuve olfactive",
          "photo": "images/visuels/boutique-interieur.jpg",
          "text": "<p>Un parfum va vous être présenté.</p><p>Ne cherchez pas son nom.<br>Ne cherchez pas à deviner sa destination.</p><p>Concentrez-vous uniquement sur ce que vous percevez.</p><p>Votre objectif : <b>identifier au moins 2 notes olfactives.</b></p><p>Discutez entre vous, comparez vos ressentis et saisissez les notes que vous pensez reconnaître.</p>",
          "button": "SAISIR NOS RÉPONSES"
        },
        {
          "type": "text",
          "title": "Vos réponses",
          "text": "<p><b>Quelles notes avez-vous reconnues ?</b></p><p>Entrez-les <b>une par une</b> : il vous en faut deux.</p>",
          "oneByOne": true,
          "atLeast": 2,
          "wrong": "<p>Vous n'avez pas encore identifié suffisamment de notes correctes.</p><p>Reprenez le parfum.<br>Concentrez-vous sur les premières sensations, puis sur ce qui reste après quelques secondes.</p><p>Échangez entre vous et réessayez.</p>",
          "gh": [
            [
              "059bf97d9c02615b",
              "a73794cb72dbdc1f"
            ],
            [
              "5550cd104f71f4ce"
            ],
            [
              "633daec3f269fcdd"
            ],
            [
              "242427592f68088e",
              "be075901ddd1c07d",
              "d0b6bce3abd7ab0b"
            ],
            [
              "6490083dba1398e2",
              "ed3be39fd45f7f8d"
            ],
            [
              "dee3dcea90cdee06",
              "4665a5fd46a51af0",
              "58edbe9e6467a795"
            ]
          ]
        },
        {
          "type": "info",
          "title": "✅ ÉPREUVE VALIDÉE",
          "photo": "images/visuels/boutique-facade-2.jpg",
          "text": "<p>Vous avez correctement identifié au moins deux notes du parfum.</p><p class=\"envelope-line\">✉️ Enveloppe à remettre : <b>{{equipe}}</b></p><p><b>Présentez maintenant cet écran à la personne de la boutique.</b><br>Elle vous remettra l'enveloppe de votre équipe.</p>",
          "button": "ENVELOPPE RÉCUPÉRÉE",
          "success": {
            "title": "✅ NOUVELLE TRACE RÉCUPÉRÉE",
            "text": "<p>Votre enveloppe contient deux éléments.</p><p>L'un vous permettra de poursuivre votre parcours.<br>L'autre pourrait sembler inutile pour l'instant.</p><p class=\"mission-alert\">CONSERVEZ TOUT.</p><p>Vous comprendrez peut-être plus tard pourquoi cet élément vous a été confié.</p>",
            "button": "POURSUIVRE LA MISSION"
          }
        }
      ],
      "C": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Une nouvelle trace",
          "photo": "images/visuels/ruelle-bougainvilliers.jpg",
          "text": "<p>Votre parcours vous conduit vers une étape différente.</p><p>Ici, aucun chiffre à décoder.<br>Aucune façade à analyser.</p><p>Pour continuer, vous allez devoir faire confiance à un autre sens : <b>votre odorat.</b></p><p>Dirigez-vous vers un endroit qui suscite les sens, rue Saint-Clair.</p><p>Lorsque vous arrivez sur place, entrez dans la boutique et indiquez simplement votre numéro d'équipe : <b>équipe {{numero}}</b>.</p>",
          "button": "NOUS SOMMES ARRIVÉS"
        },
        {
          "type": "info",
          "title": "Épreuve olfactive",
          "photo": "images/visuels/boutique-interieur.jpg",
          "text": "<p>Un parfum va vous être présenté.</p><p>Ne cherchez pas son nom.<br>Ne cherchez pas à deviner sa destination.</p><p>Concentrez-vous uniquement sur ce que vous percevez.</p><p>Votre objectif : <b>identifier au moins 2 notes olfactives.</b></p><p>Discutez entre vous, comparez vos ressentis et saisissez les notes que vous pensez reconnaître.</p>",
          "button": "SAISIR NOS RÉPONSES"
        },
        {
          "type": "text",
          "title": "Vos réponses",
          "text": "<p><b>Quelles notes avez-vous reconnues ?</b></p><p>Entrez-les <b>une par une</b> : il vous en faut deux.</p>",
          "oneByOne": true,
          "atLeast": 2,
          "wrong": "<p>Vous n'avez pas encore identifié suffisamment de notes correctes.</p><p>Reprenez le parfum.<br>Concentrez-vous sur les premières sensations, puis sur ce qui reste après quelques secondes.</p><p>Échangez entre vous et réessayez.</p>",
          "gh": [
            [
              "1563f9722f7586fd",
              "c8d4b08d1703cf3a"
            ],
            [
              "011d6d2c97ee4444"
            ],
            [
              "198d61738535f575"
            ],
            [
              "1c86c483b27a7db2"
            ]
          ]
        },
        {
          "type": "info",
          "title": "✅ ÉPREUVE VALIDÉE",
          "photo": "images/visuels/boutique-facade-2.jpg",
          "text": "<p>Vous avez correctement identifié au moins deux notes du parfum.</p><p class=\"envelope-line\">✉️ Enveloppe à remettre : <b>{{equipe}}</b></p><p><b>Présentez maintenant cet écran à la personne de la boutique.</b><br>Elle vous remettra l'enveloppe de votre équipe.</p>",
          "button": "ENVELOPPE RÉCUPÉRÉE",
          "success": {
            "title": "✅ NOUVELLE TRACE RÉCUPÉRÉE",
            "text": "<p>Votre enveloppe contient deux éléments.</p><p>L'un vous permettra de poursuivre votre parcours.<br>L'autre pourrait sembler inutile pour l'instant.</p><p class=\"mission-alert\">CONSERVEZ TOUT.</p><p>Vous comprendrez peut-être plus tard pourquoi cet élément vous a été confié.</p>",
            "button": "POURSUIVRE LA MISSION"
          }
        }
      ]
    },
    "5": {
      "name": "Maison de l'Europe",
      "photo": "images/visuels/maison-de-leurope.jpg",
      "lat": 43.21466,
      "lng": 5.53876,
      "where": "la Maison de l'Europe",
      "lastSuccess": {
        "title": "✅ DESTINATION IDENTIFIÉE",
        "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">TERRAIN DE PÉTANQUE</p>"
      },
      "A": [
        {
          "type": "text",
          "title": "Mission {{zone}} — Le message du blason",
          "photo": "images/visuels/maison-de-leurope.jpg",
          "text": "<p>Vous approchez de la fin de votre parcours.</p><p>Votre prochaine destination est cachée juste devant vous.</p><p>Observez attentivement les <b>armoiries</b> situées au-dessus de l'entrée.</p><p><b>Quels éléments y reconnaissez-vous ?</b></p>",
          "first": {
            "text": "<p>Votre parcours commence ici.</p><p>Votre prochaine destination est cachée juste devant vous.</p><p>Observez attentivement les <b>armoiries</b> situées au-dessus de l'entrée.</p><p><b>Quels éléments y reconnaissez-vous ?</b></p>"
          },
          "wrong": "Ne cherchez pas une inscription.<br>Regardez directement les symboles représentés sur les armoiries.<br>Réessayez.",
          "hints": [
            "Vous devez identifier trois éléments.",
            "Deux d'entre eux sont identiques.",
            "L'un des éléments est le bâton recourbé que porte un évêque. Les deux autres vivent dans la mer."
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Le blason vient de vous donner la clé.</p>"
          },
          "h": [
            "1f3bc479c12191c9",
            "dd076bf53300efbd",
            "ff2dee767bdb43d4",
            "9b5614ff3300c838",
            "a433001ecd9a56e7",
            "e4efeb7e400ddee0",
            "32621e8772a4774b"
          ],
          "gh": [
            [
              "2f2642068cc6871d",
              "75bb48ca2efca90f",
              "d4b0468c455d9591",
              "74a179cf99a755c4",
              "e4096e52d9f775f0",
              "728a1c1ee767b7ff",
              "8a18f99cb1098350",
              "40bd28b2fb30df89",
              "8c06caa8709eff69"
            ],
            [
              "0005d2c31b26642e",
              "c7f36c1f388d7242",
              "7f758acdae3068bc",
              "e44b920e43103ba8",
              "7f111e858b677ea0",
              "449c18ec67bfe9ea",
              "aa72e06b3bc038c9"
            ]
          ]
        },
        {
          "type": "text",
          "title": "La réserve de lettres",
          "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">S S S P C I C S O S N S I E N S O A S R O O I O S P</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment un mot en rapport avec le blason.</p>",
          "hintPenalties": [
            600
          ],
          "wrong": "Vérifiez d'abord que vous avez retiré exactement :<br>1 × CROSSE<br>2 × POISSON<br>Ensuite, utilisez toutes les lettres restantes.",
          "hints": [
            "Ce sont les armes de la ville : le mot commence par <b>CA…</b>"
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Vous avez trouvé le mot :</p><p class=\"big-code\">CASSIS</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
            "routing": true
          },
          "after": {
            "1": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">O A S S R S P R N E L A I I O A C E S G S O P P N O C N S O O B N</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>PLACE…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">PLACE BARAGNON</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "090f7dbba7c29d30",
                "9244e998d8be526c",
                "0a792bcc53efb9ff"
              ]
            },
            "2": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">S I O P A E S N E O O P S D R S S T I S S O C S O P I N C O R S</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>PORT…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">PORT DE CASSIS</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "8d24517e0969ae5b",
                "60301863596af296",
                "01d2ee85c4d4dc95",
                "1bf224fd1f2e80b8",
                "2806ba3f9393a056"
              ]
            },
            "3": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">S O S E I E G I S O O C P E T R S I I A N O M S C O S I E L P S H N S N L</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>ÉGLISE…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">ÉGLISE SAINT-MICHEL</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "662a402ef8d1b1c9",
                "662a402ef8d1b1c9",
                "662a402ef8d1b1c9",
                "82f5225885538351",
                "82f5225885538351",
                "82f5225885538351",
                "82f5225885538351",
                "5383263578a876cb"
              ]
            },
            "4": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">P O S L E S I N S C O S N O A S D E I O S S A S R I S P U O C E</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>L'EAU…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">L'EAU DE CASSIS</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "5ffa8164a6096010",
                "72bc69912977e617",
                "77d177f224ac369c",
                "8da9a3e5b218c30f"
              ]
            },
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">O N E P P Q O I A C I S S R S A S T T S E N R P O S O E R E O D N E I N U</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre destination finale.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>TERRAIN…</b>"
              ],
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "h": [
            "53ff32eaedcb23cc"
          ]
        }
      ],
      "B": [
        {
          "type": "text",
          "title": "Mission {{zone}} — Le blason à double fond",
          "photo": "images/visuels/maison-de-leurope.jpg",
          "text": "<p>La fin approche.</p><p>Mais avant de rejoindre votre destination finale, vous allez devoir utiliser les <b>armoiries</b> de la Maison de l'Europe.</p><p>Observez-les attentivement.</p><p><b>Quels trois éléments voyez-vous ?</b></p>",
          "wrong": "Regardez les symboles représentés au-dessus de l'entrée.<br>Deux sont identiques.",
          "hints": [
            "Vous devez identifier trois éléments.",
            "Deux d'entre eux sont identiques.",
            "L'un des éléments est le bâton recourbé que porte un évêque. Les deux autres vivent dans la mer."
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Le blason vient de vous donner la clé.</p>"
          },
          "h": [
            "1f3bc479c12191c9",
            "dd076bf53300efbd",
            "ff2dee767bdb43d4",
            "9b5614ff3300c838",
            "a433001ecd9a56e7",
            "e4efeb7e400ddee0",
            "32621e8772a4774b"
          ],
          "gh": [
            [
              "2f2642068cc6871d",
              "75bb48ca2efca90f",
              "d4b0468c455d9591",
              "74a179cf99a755c4",
              "e4096e52d9f775f0",
              "728a1c1ee767b7ff",
              "8a18f99cb1098350",
              "40bd28b2fb30df89",
              "8c06caa8709eff69"
            ],
            [
              "0005d2c31b26642e",
              "c7f36c1f388d7242",
              "7f758acdae3068bc",
              "e44b920e43103ba8",
              "7f111e858b677ea0",
              "449c18ec67bfe9ea",
              "aa72e06b3bc038c9"
            ]
          ]
        },
        {
          "type": "text",
          "title": "La réserve de lettres",
          "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">R O S S I P I S P N C S E S S N O O I O S C S A S O</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de un mot en rapport avec le blason.</p>",
          "hintPenalties": [
            600
          ],
          "wrong": "Vérifiez d'abord que vous avez retiré exactement :<br>1 × CROSSE<br>2 × POISSON<br>Ensuite, utilisez toutes les lettres restantes.",
          "hints": [
            "Les lettres restantes commencent par former :<br><b>CA…</b>"
          ],
          "success": {
            "title": "✅ INDICE DÉCRYPTÉ",
            "text": "<p>Vous avez trouvé le mot :</p><p class=\"big-code\">CASSIS</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
            "routing": true
          },
          "after": {
            "1": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">G N A S P R O I C A P R N N N E S S A C O I L S O S O S O P O E B</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>PLACE…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">PLACE BARAGNON</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "090f7dbba7c29d30",
                "9244e998d8be526c",
                "0a792bcc53efb9ff"
              ]
            },
            "2": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">P I S P S O T C O O S S E S S D C O E A I N O N R O S R S I S P</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>PORT…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">PORT DE CASSIS</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "8d24517e0969ae5b",
                "60301863596af296",
                "01d2ee85c4d4dc95",
                "1bf224fd1f2e80b8",
                "2806ba3f9393a056"
              ]
            },
            "3": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">L O N E G E S C O S C I S S S N I S E T R I E S O P I I L S O O N P H M A</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>ÉGLISE…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">ÉGLISE SAINT-MICHEL</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "662a402ef8d1b1c9",
                "662a402ef8d1b1c9",
                "662a402ef8d1b1c9",
                "82f5225885538351",
                "82f5225885538351",
                "82f5225885538351",
                "82f5225885538351",
                "5383263578a876cb"
              ]
            },
            "4": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">A C S S O S O S U O I S E R C A O E E P S N L I N D I S O S P S</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre prochaine destination.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>L'EAU…</b>"
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">L'EAU DE CASSIS</p><p>Votre passage à la Maison de l'Europe est validé.</p>",
                "routing": true
              },
              "h": [
                "5ffa8164a6096010",
                "72bc69912977e617",
                "77d177f224ac369c",
                "8da9a3e5b218c30f"
              ]
            },
            "6": {
              "title": "Le rendez-vous de l'Inconnu",
              "text": "<p><b>UNE NOUVELLE TRACE</b></p>\n    <p>Cette fois, ce n'est ni un message ni un objet que l'Inconnu a laissé derrière lui.<br>C'est une <b>habitude</b>.</p>\n    <p>Un témoin se souvient qu'il aimait s'accorder une pause dans Cassis : il s'installait face au port, observait les bateaux… et prenait simplement un café.<br>\n    Il semblait apprécier particulièrement un établissement. À vous de le retrouver.</p>\n    <p class=\"quote\">Depuis près d'un siècle,<br>j'observe les bateaux entrer et sortir du port.<br>Mon nom évoque ceux dont la vie est intimement liée à la mer.<br>\n    On peut venir chez moi dès le matin,<br>s'installer face à l'eau<br>et prendre le temps d'un café.<br>L'Inconnu en avait fait l'un de ses repères.</p>\n    <p><b>Quel est ce lieu ?</b></p><p>Lorsque vous pensez l'avoir identifié, rendez-vous sur place.<br>Quelqu'un vous y attend.</p>",
              "wrong": "Cherchez un établissement du quai, face au port, où l'on peut prendre un café dès le matin.<br>Son nom évoque la mer et ceux qui y travaillent.",
              "hints": [
                "Il s'agit d'un bar situé sur le quai, face aux bateaux.",
                "Son nom commence par <b>BAR</b> et se termine par un mot qui évoque la mer."
              ],
              "success": {
                "title": "✅ DESTINATION IDENTIFIÉE",
                "text": "<p>Vous avez trouvé :</p><p class=\"big-code\">BAR DE LA MARINE</p><p>Votre prochaine destination est le <b>Bar de la Marine</b>, 5 quai des Baux.<br>Rendez-vous sur place : quelqu'un vous y attend.</p>",
                "button": "Continuer la mission"
              },
              "h": [
                "e73039fd8d069672",
                "0582828a258f78d9",
                "725289a27d45dfcc",
                "bc2669a2eacbc723",
                "f96f707d62768312",
                "50b76905a367dc88"
              ]
            },
            "final": {
              "text": "<p>Dans la réserve suivante, retirez <b>exactement</b> toutes les lettres nécessaires pour écrire :</p><p class=\"reserve-cible\">CROSSE POISSON POISSON</p><p>Voici votre réserve :</p><p class=\"reserve\">O P A P E R N O I R O E O S T E N I P O S S E S T A S S U D Q N N C E R I</p><p>Une fois toutes les lettres du blason retirées, il vous restera certaines lettres.<br>Réorganisez-les : elles forment le nom de votre destination finale.</p>",
              "hints": [
                "Les lettres restantes commencent par former :<br><b>TERRAIN…</b>"
              ],
              "h": [
                "cab91489a859b505",
                "cab91489a859b505",
                "881b27a5045117bf",
                "a02e581f895d2ac1",
                "76698bf284309631",
                "32c38040debd5e7c",
                "581a4dfad764829a",
                "0127ee232eadacb1",
                "27f846c4240e328d",
                "1babb03ef46e0021"
              ]
            }
          },
          "h": [
            "53ff32eaedcb23cc"
          ]
        }
      ]
    },
    "6": {
      "name": "Bar de la Marine",
      "notFirstNorLast": true,
      "lat": 43.21455,
      "lng": 5.53905,
      "where": "le Bar de la Marine, 5 quai des Baux",
      "A": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Vous n'êtes pas seuls à chercher",
          "text": "<p class=\"big-code\">VOUS AVEZ RETROUVÉ SON REPÈRE</p>\n      <p>Vous êtes au bon endroit. L'Inconnu venait bien ici.</p>\n      <p>Mais vous n'êtes pas les premiers à vous intéresser à lui.</p>\n      <p><b>Le Maître du jeu vous attend sur place.</b><br>Il détient de nouveaux témoignages.<br>Et pour la première fois depuis le début de votre enquête… ils décrivent peut-être l'homme que vous recherchez.</p>\n      <p>Sept témoins affirment avoir aperçu l'Inconnu. Le problème ?<br>Leurs descriptions ne concordent pas. L'une d'elles pourrait pourtant correspondre à l'homme recherché depuis le début.</p>\n      <p><b>Rejoignez le Maître du jeu.</b><br>Chaque équipe pioche un papier au hasard, sans regarder : le signalement obtenu devient celui de l'équipe.</p>",
          "button": "J'AI MON SIGNALEMENT"
        },
        {
          "type": "verdict",
          "title": "Votre signalement",
          "text": "<p class=\"big-code\">VOTRE SIGNALEMENT EST ENTRE VOS MAINS</p>\n      <p>Vous détenez maintenant l'un des témoignages concernant l'Inconnu.<br>Quelque part dans Cassis se trouve peut-être une personne correspondant à cette description.</p>\n      <p><b>Votre mission : retrouvez-la.</b></p>\n      <p>Lorsque vous pensez tenir votre suspect :</p>\n      <ul><li>obtenez son accord pour participer ;</li><li>réunissez toute votre équipe autour d'elle ;</li><li>prenez une photographie ;</li><li>envoyez-la au Maître du jeu via la messagerie.</li></ul>\n      <p>⚠️ La photographie doit permettre de vérifier clairement les deux caractéristiques de votre signalement.<br>Toute l'équipe doit être visible.</p>",
          "waiting": "<b>Une fois la photo envoyée</b><br>Attendez le verdict du Maître du jeu.",
          "refused": "<b>LE SIGNALEMENT NE CORRESPOND PAS</b>\n      <p>Votre photographie ne permet pas de confirmer le témoignage.<br>Quelque chose ne correspond pas aux deux caractéristiques recherchées.</p>\n      <p>Poursuivez vos recherches dans Cassis.<br>Vous pouvez envoyer une nouvelle photographie dès que vous pensez avoir trouvé le bon profil.</p>",
          "success": {
            "title": "✅ SIGNALEMENT CONFIRMÉ",
            "text": "<p>La personne retrouvée correspond bien au témoignage.</p>\n        <p>Mais est-ce réellement l'homme que vous recherchez depuis le début ?<br>Impossible de l'affirmer.</p>\n        <p>Vous venez néanmoins d'écarter une nouvelle zone d'ombre de votre enquête.</p>"
          },
          "abandonPenalty": 720,
          "abandonButton": "ABANDONNER LA RECHERCHE",
          "abandonTitle": "VOUS VOULEZ RENONCER ?",
          "abandonText": "L'Inconnu ne se laissera peut-être pas retrouver aussi facilement.<br>\n      Vous pouvez abandonner ce signalement et poursuivre votre parcours sans rapporter de photographie valide.<br>\n      Mais renoncer à une piste a un prix : <b>+12 MINUTES</b>.<br>Ces 12 minutes de pénalité seront ajoutées au temps total de votre équipe et auront un impact direct sur le classement.",
          "abandonOk": "ABANDONNER LE SIGNALEMENT — +12 MIN",
          "abandon": {
            "title": "PISTE ABANDONNÉE",
            "text": "<p>Vous avez choisi de mettre fin à vos recherches.</p><p><b>+12 minutes</b> ont été ajoutées à votre temps.</p>\n        <p>Vous ne saurez jamais si la personne décrite dans votre témoignage pouvait réellement être l'Inconnu…</p><p>Votre enquête continue.</p>\n        <p class=\"mission-alert\">ZONE PASSÉE AVEC PÉNALITÉ</p>"
          }
        }
      ],
      "B": [
        {
          "type": "info",
          "title": "Mission {{zone}} — Vous n'êtes pas seuls à chercher",
          "text": "<p class=\"big-code\">VOUS AVEZ RETROUVÉ SON REPÈRE</p>\n      <p>Vous êtes au bon endroit. L'Inconnu venait bien ici.</p>\n      <p>Mais vous n'êtes pas les premiers à vous intéresser à lui.</p>\n      <p><b>Le Maître du jeu vous attend sur place.</b><br>Il détient de nouveaux témoignages.<br>Et pour la première fois depuis le début de votre enquête… ils décrivent peut-être l'homme que vous recherchez.</p>\n      <p>Sept témoins affirment avoir aperçu l'Inconnu. Le problème ?<br>Leurs descriptions ne concordent pas. L'une d'elles pourrait pourtant correspondre à l'homme recherché depuis le début.</p>\n      <p><b>Rejoignez le Maître du jeu.</b><br>Chaque équipe pioche un papier au hasard, sans regarder : le signalement obtenu devient celui de l'équipe.</p>",
          "button": "J'AI MON SIGNALEMENT"
        },
        {
          "type": "verdict",
          "title": "Votre signalement",
          "text": "<p class=\"big-code\">VOTRE SIGNALEMENT EST ENTRE VOS MAINS</p>\n      <p>Vous détenez maintenant l'un des témoignages concernant l'Inconnu.<br>Quelque part dans Cassis se trouve peut-être une personne correspondant à cette description.</p>\n      <p><b>Votre mission : retrouvez-la.</b></p>\n      <p>Lorsque vous pensez tenir votre suspect :</p>\n      <ul><li>obtenez son accord pour participer ;</li><li>réunissez toute votre équipe autour d'elle ;</li><li>prenez une photographie ;</li><li>envoyez-la au Maître du jeu via la messagerie.</li></ul>\n      <p>⚠️ La photographie doit permettre de vérifier clairement les deux caractéristiques de votre signalement.<br>Toute l'équipe doit être visible.</p>",
          "waiting": "<b>Une fois la photo envoyée</b><br>Attendez le verdict du Maître du jeu.",
          "refused": "<b>LE SIGNALEMENT NE CORRESPOND PAS</b>\n      <p>Votre photographie ne permet pas de confirmer le témoignage.<br>Quelque chose ne correspond pas aux deux caractéristiques recherchées.</p>\n      <p>Poursuivez vos recherches dans Cassis.<br>Vous pouvez envoyer une nouvelle photographie dès que vous pensez avoir trouvé le bon profil.</p>",
          "success": {
            "title": "✅ SIGNALEMENT CONFIRMÉ",
            "text": "<p>La personne retrouvée correspond bien au témoignage.</p>\n        <p>Mais est-ce réellement l'homme que vous recherchez depuis le début ?<br>Impossible de l'affirmer.</p>\n        <p>Vous venez néanmoins d'écarter une nouvelle zone d'ombre de votre enquête.</p>"
          },
          "abandonPenalty": 720,
          "abandonButton": "ABANDONNER LA RECHERCHE",
          "abandonTitle": "VOUS VOULEZ RENONCER ?",
          "abandonText": "L'Inconnu ne se laissera peut-être pas retrouver aussi facilement.<br>\n      Vous pouvez abandonner ce signalement et poursuivre votre parcours sans rapporter de photographie valide.<br>\n      Mais renoncer à une piste a un prix : <b>+12 MINUTES</b>.<br>Ces 12 minutes de pénalité seront ajoutées au temps total de votre équipe et auront un impact direct sur le classement.",
          "abandonOk": "ABANDONNER LE SIGNALEMENT — +12 MIN",
          "abandon": {
            "title": "PISTE ABANDONNÉE",
            "text": "<p>Vous avez choisi de mettre fin à vos recherches.</p><p><b>+12 minutes</b> ont été ajoutées à votre temps.</p>\n        <p>Vous ne saurez jamais si la personne décrite dans votre témoignage pouvait réellement être l'Inconnu…</p><p>Votre enquête continue.</p>\n        <p class=\"mission-alert\">ZONE PASSÉE AVEC PÉNALITÉ</p>"
          }
        }
      ]
    }
  },
  "final": {
    "name": "Terrains de pétanque",
    "where": "les terrains de pétanque, quai Saint-Pierre",
    "lat": 43.21361,
    "lng": 5.5383,
    "steps": [
      {
        "type": "info",
        "title": "PARCOURS TERMINÉ",
        "photo": "images/visuels/petanque-port.jpg",
        "text": "<p class=\"lead\">Vous avez validé vos 5 lieux.</p><p><b>Mais votre mission n'est pas terminée.</b></p><p>Conservez tout ce que vous avez récupéré et rejoignez immédiatement :</p><div class=\"destination\"><b>Terrains de pétanque</b><small>quai Saint-Pierre</small></div><p>À votre arrivée, attendez les instructions du Maître du jeu.</p><p class=\"mission-alert\">Ne partagez encore aucun élément avec les autres équipes.</p>",
        "button": "REJOINDRE LE POINT FINAL"
      },
      {
        "type": "text",
        "title": "Arrivée au point final",
        "photo": "images/visuels/petanque-golden.jpg",
        "text": "<p>Vous êtes arrivés ?</p><p>Demandez le <b>code d'arrivée</b> au Maître du jeu et saisissez-le : il arrête votre chrono.</p>",
        "h": [
          "8a25b67e1a15945d"
        ]
      }
    ],
    "finale": {
      "type": "text",
      "introTitle": "MISSION FINALE",
      "intro": "<p>Vous avez parcouru Cassis séparément.</p><p>Vous avez tous récupéré un fragment.</p><p>Il est maintenant temps de comprendre pourquoi.</p><p class=\"keep\">RÉUNISSEZ VOS 7 CARTES.</p><p>À partir de maintenant :</p><p class=\"keep\">VOUS N'ÊTES PLUS 7 ÉQUIPES.<br>VOUS N'ÊTES PLUS QU'UN SEUL GROUPE.</p>",
      "button": "COMMENCER LA FINALE",
      "title": "Le dernier secret",
      "text": "<p>Réunissez les 7 cartes mystères et assemblez leurs fragments, tous ensemble.</p><p><b>Qui est l'homme que vous suiviez depuis le début ?</b></p>",
      "wrong": "Ce n'est pas son nom.<br>Réunissez bien les 7 cartes et assemblez tous les fragments.",
      "revealPhoto": "images/visuels/monsieur-praline.jpg",
      "reveal": "<p>L'inconnu de Cassis a enfin un nom :</p><p class=\"big-code\">{{reponse}}</p><p>C'est l'homme que vous suiviez depuis le début, celui qui cherchait à retrouver une saveur d'antan pour la réinventer.</p><p>Vous avez percé son secret.<br>Il ne vous reste plus qu'à <b>le goûter</b>.</p><p class=\"end\">Bravo à toute l'équipe !</p>",
      "h": [
        "79146382da27476f",
        "b7dcaaec1387b479",
        "93470e28885cc516"
      ]
    }
  },
  "version": "2026.12.07-1459",
  "answerBook": {
    "salt": "anBuZ5IkOr4H88iLPM++/A==",
    "iv": "SKUgfkthPb3HOg3m",
    "data": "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"
  }
};
