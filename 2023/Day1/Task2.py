with open("code.txt", "r") as fichier:
    lignes= fichier.readlines()
    taille= len(lignes)

liste=[]

def change_chiffre(chiffre,lignes,i,a):
        lignes[i] = list(lignes[i]) 
        lignes[i][a] = chiffre  
        lignes[i] = ''.join(lignes[i])

def cherche_lettre(chiffre,lettres,lignes,i):
    if lignes[i].find(lettres)!=-1:
        a=lignes[i].find(lettres)+1
        change_chiffre(chiffre,lignes,i,a)


for i in range(taille):
    for j in range(len(lignes[i])):
        cherche_lettre("0","zero",lignes,i)
        cherche_lettre("1","one",lignes,i)
        cherche_lettre("2","two",lignes,i)
        cherche_lettre("3","three",lignes,i)
        cherche_lettre("4","four",lignes,i)
        cherche_lettre("5","five",lignes,i)
        cherche_lettre("6","six",lignes,i)
        cherche_lettre("7","seven",lignes,i)
        cherche_lettre("8","eight",lignes,i)
        cherche_lettre("9","nine",lignes,i)

for i in range(taille):
    ligne=[]
    for j in range(len(lignes[i])):
        
        match lignes[i][j]:
            case "0":
                ligne.append(0)
            case "1":
                ligne.append(1)
            case "2":
                ligne.append(2)
            case "3":
                ligne.append(3)
            case "4":
                ligne.append(4)
            case "5":
                ligne.append(5)
            case "6":
                ligne.append(6)
            case "7":
                ligne.append(7)
            case "8":
                ligne.append(8)
            case "9":
                ligne.append(9)
    liste.append(ligne)


matrice=[]
for i in range(taille):
     nombre=str(liste[i][0])+str(liste[i][-1])
     matrice.append(nombre)

réponse=0
for i in range(taille):
    réponse=réponse+int(matrice[i])

print(matrice)
print(réponse)