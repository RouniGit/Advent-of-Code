with open("a.txt", "r") as fichier:
    table= fichier.read()
    lignes= table.splitlines()
    taille= len(lignes[0])
         
print(table[1])
print(lignes)
print(taille)