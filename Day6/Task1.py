with open("code.txt", "r") as fichier:
    table= fichier.read()
    lignes= table.splitlines()
    taille= len(lignes)

time=[]
distance=[]

time.append([int(nombre) for nombre in lignes[0].split() if nombre.isdigit()])
distance.append([int(nombre) for nombre in lignes[1].split() if nombre.isdigit()])
    

print(time)
print(distance)