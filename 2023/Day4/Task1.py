with open("code.txt", "r") as fichier:
    table= fichier.read()
    lignes= table.splitlines()
    taille= len(lignes)

winning=[]
have=[]
matrice=[]

for i in range(taille):
    parties = lignes[i].split('|')

    winning.append([int(nombre) for nombre in parties[0].split() if nombre.isdigit()])
    have.append([int(nombre) for nombre in parties[1].split() if nombre.isdigit()])

th=len(have[0])
tw=len(winning[0])


for i in range(taille):
    gagnant=0
    for j in range(th):
        for h in range(tw):
            if have[i][j]==winning[i][h]:
                gagnant=gagnant+1
    if not gagnant==0:
        matrice.append(2**(gagnant-1))

résultat=0
for i in range(len(matrice)):
    résultat=résultat+matrice[i]
    
print(matrice)

print(résultat)
