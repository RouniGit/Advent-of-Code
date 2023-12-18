with open("code.txt", "r") as fichier:
    lignes= fichier.readlines()
    taille= len(lignes)

liste=[]

for i in range(taille):
        liste.append(lignes[i][:-1])

print(liste)