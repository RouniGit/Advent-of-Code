with open("code.txt", "r") as fichier:
    lignes= fichier.readlines()
    taille= len(lignes)

list=[]

for i in range(taille):
    if lignes[i].find("four")!=-1:
        a=lignes[i].find("four")
        lignes[i][a]="4"
    print(lignes[i])
       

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
    list.append(ligne)


matrice=[]
for i in range(taille):
     nombre=str(list[i][0])+str(list[i][-1])
     matrice.append(nombre)

réponse=0
for i in range(taille):
    réponse=réponse+int(matrice[i])

print(matrice)
print(réponse)