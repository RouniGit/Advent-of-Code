with open("code.txt", "r") as fichier:
    table= fichier.read()
    lignes= table.splitlines()
    taille= len(lignes)

matrice=[]

seeds=[]
seed_to_soil=[i for i in range(4000000000)]
soil_to_fertilizer=[i for i in range(4000000000)]
fertilizer_to_water=[i for i in range(4000000000)]
water_to_light=[i for i in range(4000000000)]
light_to_temperature=[i for i in range(4000000000)]
temperature_to_humidity=[i for i in range(4000000000)]
humidity_to_location=[i for i in range(4000000000)]

StS=[]
StF=[]
FtW=[]
WtL=[]
LtT=[]
TtH=[]
HtL=[]

table=[seed_to_soil,soil_to_fertilizer,fertilizer_to_water,water_to_light,light_to_temperature,temperature_to_humidity,humidity_to_location]
tableau=[seeds,StS,StF,FtW,WtL,LtT,TtH,HtL]

for i in range(taille):
    matrice.append([int(nombre) for nombre in lignes[i].split() if nombre.isdigit()])

a=0
for i in range(taille):
        if matrice[i]==[]:
            a=a+1
        else:
            tableau[a].append(matrice[i])

def convert(tableau,table):
    for i in range(len(tableau)):
        value=int(tableau[i][0])
        begin=int(tableau[i][1])
        end=int(tableau[i][2])
        for j in range(end):
            h=j+begin
            table[h]=value+j          
       
for i in range(len(table)):
    convert(tableau[i+1],table[i])

liste=[]
for i in range(len(seeds)):
    for j in range(len(seeds[i])):
        value=int(seeds[i][j])
        for h in range(len(table)):
            value=int(table[h][value])
        liste.append(value)
 
réponse=4000000000    
for i in range(len(liste)):
    réponse=min(réponse,liste[i])

print(réponse)