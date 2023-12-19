with open("code.txt", "r") as fichier:
    table= fichier.read()
    lignes= table.splitlines()
    tl=len(lignes[0])
    taille= len(lignes)*tl

        
liste=[] 
         
def special(character):
    if character == ".":
        return 0
    if '0' <= character <= '9':
        return 1
    if character=="\n":
        return -2
    return -1

def nombre(i):
    if special(table[i-1])==1:
        nombre(i-1)
    else:
        x=0
        chiffre=""
        while special(table[i+x])==1:
            chiffre=chiffre+str(table[i+x])         
            x=x+1
        liste.append(chiffre)
def tour(i):
    if special(table[i-1])==1:
        nombre(i-1)
    if special(table[i+1])==1:
        nombre(i+1)
    
    if special(table[i-tl-2])==1:
        nombre(i-tl-2)
    elif special(table[i-tl-1])==1:
        nombre(i-tl-1)
        
    if special(table[i+tl])==1:
        nombre(i+tl)
    elif special(table[i+tl+1])==1:
        nombre(i+tl+1)
        
    if special(table[i+tl+1])==0:
        if special(table[i+tl+2])==1:
            nombre(i+tl+2)

    if special(table[i-tl-1])==0:
        if special(table[i-tl])==1:
            nombre(i-tl)
            
for i in range(len(table)):
    if special(table[i])==-1:
        tour(i)
        
réponse=0

for i in range(len(liste)):
    réponse=réponse+int(liste[i])

print(liste)
print(réponse)