with open("code.txt", "r") as fichier:
    lignes= fichier.readlines()
    taille= len(lignes)
    
liste=[]
R=12
G=13
B=14

def change_couleur(couleur,liste,i,a):
        liste[i] = list(liste[i]) 
        liste[i][a] = couleur  
        liste[i] = ''.join(liste[i])
        
def cherche_couleur(couleur,i,RGB):
    if liste[i].find(couleur)!=-1:
        a=liste[i].find(couleur)+1
        if int(liste[i][a-4:a-2]) > RGB:
            return False
        change_couleur("X",liste,i,a)
    return True

for i in range(taille):
        liste.append(lignes[i][:-1])

matrice=[]

def find_couleur(i):
    if liste[i].find("red")!=-1 or liste[i].find("green")!=-1 or liste[i].find("blue")!=-1:
        return True
    else:
        return False
    
for i in range(taille):
    while find_couleur(i):
        if cherche_couleur("red",i,R) == True and cherche_couleur("green",i,G) == True and cherche_couleur("blue",i,B) == True:
            if matrice:
                if matrice[-1] != i+1:
                    matrice.append(i+1)
            else:
                matrice.append(i+1)
        else:
            break

tableau=[]

for i in range(taille):
    if find_couleur(i) == False:
        tableau.append(i+1)
        
réponse=0
for i in range(len(tableau)):
    réponse=réponse+tableau[i]
    
print(réponse)



