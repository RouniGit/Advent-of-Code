with open("code.txt", "r") as fichier:
    lignes= fichier.readlines()
    taille= len(lignes)

liste=[]

for i in range(taille):
        liste.append(lignes[i][:-1])

réponse=0

for i in range(taille):  
    value=0
    for j in range(len(liste[i])):
        value= value + ord(liste[i][j])
        value= value * 17
        value= value % 256
    réponse=réponse+value
    
print(réponse)