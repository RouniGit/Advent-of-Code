with open("code.txt", "r") as fichier:
    lignes= fichier.readlines()
    taille= len(lignes)

liste=[]

for i in range(taille):
        liste.append(lignes[i][:-1])

lettres=[]          
symboles=[]
nombres=[]

for i in range(taille):
    if not liste[i].find("=") == -1:
        symboles.append("=")
        lettres.append(liste[i][:-2])
        nombres.append(liste[i][-1])
    if not liste[i].find("-") == -1:
        symboles.append("-")
        lettres.append(liste[i][:-1])
        nombres.append(0)

def ascii(lettres):
    value=0
    for i in range(len(lettres)):
        value= value + ord(lettres[i])
        value= value * 17
        value= value % 256
    return value

nombre_box=[[] for _ in range(256)]
lettres_box=[[] for _ in range(256)]

for i in range(taille):
    if lettres[i] in lettres_box[ascii(lettres[i])]:
        if symboles[i] == "=":
            position=lettres_box[ascii(lettres[i])].index(lettres[i])
            nombre_box[ascii(lettres[i])][position]=nombres[i] 
        else:
            position=lettres_box[ascii(lettres[i])].index(lettres[i])
            nombre_box[ascii(lettres[i])].pop(position)
            lettres_box[ascii(lettres[i])].pop(position)
    elif symboles[i] == "=":
        nombre_box[ascii(lettres[i])].append(nombres[i])
        lettres_box[ascii(lettres[i])].append(lettres[i])

calcul=[]

réponse=0
for i in range(len(nombre_box)):
    for j in range(len(nombre_box[i])):
        calcul.append((i+1)*(j+1)*int(nombre_box[i][j]))

for i in range(len(calcul)):
    réponse=réponse+int(calcul[i])

print(réponse)
