with open("chemin.txt", "r") as fichier:
    lignes= fichier.readlines()

    chemin = lignes [0] [:-1]
    taille = len(lignes)-2

list = []
for i in range(taille):
    if lignes [i+1] [2:3] == "A":
        case = lignes [i+1] [0:3]
        list.append(case)

def trouve_chemin(case, sens):
    for i in range(taille):
        if case == lignes[i + 2][0:3]:
            if sens == 'L':
                return lignes[i + 2][7:10]
            elif sens == 'R':
                return lignes[i + 2][12:15]
            
steps = 0

def same_last_letter(list,letter):
        last_letter=[]
        for element in list:
            last_letter.append(element [2])
        for i in range(len(list)):
            if last_letter[i] != letter:
                return False
        return True

z_letter = False

while not z_letter:
    for i in range(len(chemin)):
        while not z_letter:
            for j in range(len(list)):
                list[j] = trouve_chemin(list[j] , chemin[i])
                if j == len(list):
                    break
            steps += 1
            print(steps)
            z_letter=same_last_letter(list,"Z")
print(steps)