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
          "text": "<p class=\"big-code\">VOTRE SIGNALEMENT EST ENTRE VOS MAINS</p>\n      <p>Vous détenez maintenant l'un des témoignages concernant l'Inconnu.<br>Quelque part dans Cassis se trouve peut-être une personne correspondant à cette description.</p>\n      <p><b>Votre mission : retrouvez-la.</b></p>\n      <p>Lorsque vous pensez tenir votre suspect :</p>\n      <ul><li>obtenez son accord pour participer ;</li><li>réunissez toute votre équipe autour d'elle ;</li><li>prenez une photographie ;</li><li><mark class=\"surlignage\">envoyez-la au Maître du jeu via la messagerie (en haut à droite)</mark>.</li></ul>\n      <p>⚠️ La photographie doit permettre de vérifier clairement les deux caractéristiques de votre signalement.<br>Toute l'équipe doit être visible.</p>",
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
          "text": "<p class=\"big-code\">VOTRE SIGNALEMENT EST ENTRE VOS MAINS</p>\n      <p>Vous détenez maintenant l'un des témoignages concernant l'Inconnu.<br>Quelque part dans Cassis se trouve peut-être une personne correspondant à cette description.</p>\n      <p><b>Votre mission : retrouvez-la.</b></p>\n      <p>Lorsque vous pensez tenir votre suspect :</p>\n      <ul><li>obtenez son accord pour participer ;</li><li>réunissez toute votre équipe autour d'elle ;</li><li>prenez une photographie ;</li><li><mark class=\"surlignage\">envoyez-la au Maître du jeu via la messagerie (en haut à droite)</mark>.</li></ul>\n      <p>⚠️ La photographie doit permettre de vérifier clairement les deux caractéristiques de votre signalement.<br>Toute l'équipe doit être visible.</p>",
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
  "version": "2026.12.07-1500",
  "answerBook": {
    "salt": "bH54VZd+C7Y5VsrbTThUQA==",
    "iv": "eNYbsfJ/+/V3OY4A",
    "data": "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"
  }
};
