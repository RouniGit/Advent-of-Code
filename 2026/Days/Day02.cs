using System.Text.Json;
namespace AoC2026.Days;

public class Day02 : IDay
{

    private static int WhichPosition(string[] tableau, string cible)
    {
        return Array.IndexOf(tableau, cible);
    }

    private static int Modulo(int x, int modulo)
    {
        return ((((x - 1) % modulo) + modulo) % modulo) + 1;
    }
    public static void Solve()
    {
        string lines = File.ReadAllLines("Inputs/day02.txt")[0];
        string[] waypoints = ["r", "o", "y", "g", "b", "v"];

        string program = "r" + lines;

        var answer = 0;

        for (int i = 0; i < program.Length - 1; i++)
        {
            int currentPosition = WhichPosition(waypoints, program[i].ToString());
            int nextPosition = WhichPosition(waypoints, program[i + 1].ToString());
            int travelDistance = Modulo(nextPosition - currentPosition, waypoints.Length);
            answer += travelDistance;
        }

        Console.WriteLine($"Answer Task 1: {answer}");

        const string ordre = "rvbgyo";

        string programTrie = new([.. program.OrderBy(c => ordre.IndexOf(c))]);

        var answer2 = 0;

        for (int i = 0; i < programTrie.Length - 1; i++)
        {
            int currentPosition = WhichPosition(waypoints, programTrie[i].ToString());
            int nextPosition = WhichPosition(waypoints, programTrie[i + 1].ToString());
            int travelDistance = Modulo(nextPosition - currentPosition, waypoints.Length);
            answer2 += travelDistance;
        }
        Console.WriteLine($"Answer Task 2: {answer2}");
    }

}