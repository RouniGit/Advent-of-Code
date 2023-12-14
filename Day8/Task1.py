with open("chemin.txt", "r") as fichier:
    lignes= fichier.readlines()

    chemin = lignes [0] [:-1]
    taille = len(lignes)-2


def trouve_chemin(case, sens):
    for i in range(taille):
        if case == lignes[i + 2][0:3]:
            if sens == 'L':
                return lignes[i + 2][7:10]
            elif sens == 'R':
                return lignes[i + 2][12:15]

steps = 0
case = "AAA"

while case != "ZZZ":
    for i in range(len(chemin)):

        case = trouve_chemin(case, chemin[i])

        steps += 1

print(steps)
