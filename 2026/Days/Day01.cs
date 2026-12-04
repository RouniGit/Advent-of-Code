using System.Text.Json;
namespace AoC2026.Days;

public class Day01 : IDay
{
    public static void Solve()
    {
        // sépare par lignes
        string[] lines = File.ReadAllLines("Inputs/day01.txt");

        // recupère tout le texte
        string rawText = File.ReadAllText("Inputs/day01.txt");
        // met tout dans une ligne
        string oneLine = rawText.Replace("\r\n", " ").Replace("\n", " ");

        // affiche les 5 premières lignes
        // Console.WriteLine($"Les 5 premières lignes :\n{string.Join("\n", lines[..5])}");

        // affiche les 5 premiers caractères (en comptant les \n et les \r)
        // Console.WriteLine($"Les 5 premières caractères : \n{rawText[0..5]}");

        Dictionary<string, int> compteurs = lines
    .GroupBy(x => x)
    .ToDictionary(groupe => groupe.Key, groupe => groupe.Count());

        var compteursTries = compteurs
            .OrderByDescending(c => c.Value)
            .ToList();

        // console.log en Json
        // Console.WriteLine(JsonSerializer.Serialize(compteursTries));

        Console.WriteLine("Les 3 nombres les plus fréquents sont :");
        foreach (var item in compteursTries[..3])
        {
            Console.WriteLine($"- '{item.Key}' avec {item.Value} occurrences");
        }

        Console.WriteLine($"Answer Task 1: {int.Parse(compteursTries[0].Key) * int.Parse(compteursTries[1].Key) * int.Parse(compteursTries[2].Key)}");

        Console.WriteLine($"Answer Task 2: {int.Parse(compteursTries[^1].Key) * int.Parse(compteursTries[^2].Key) * int.Parse(compteursTries[^3].Key)}");
    }

}