using System.Text.Json;
namespace AoC2026.Days;

public class Day03 : IDay
{

    private static bool IsDiagonal(int[] x, int[] y)
    {
        return Math.Abs(x[0] - y[0]) == Math.Abs(x[1] - y[1]);
    }

    private static bool IsDescendingDiagonal(int[] x, int[] y)
    {
        if ((x[0] - y[0]) == (x[1] - y[1]))
            return true;
        else return false;
    }

    private static bool IsSquare(List<int[]> x, List<int[]> y)
    {
        if (x[0][0] == y[0][0] && x[1][1] == y[0][1] &&
            x[1][0] == y[1][0] && x[0][1] == y[1][1])
            return true;
        else return false;
    }

    private static int[] GetVector(int[] x, int[] y)
    {
        return [x[0] - y[0], x[1] - y[1]];
    }

    private static List<int[]> GetCandidats(int[] x, int[] y)
    {
        var vector = GetVector(x, y);
        List<int[]> candidats = [];
        // A 
        candidats.Add([x[0] + vector[1], x[1] - vector[0]]);
        // C 
        candidats.Add([x[0] - vector[1], x[1] + vector[0]]);
        // B 
        candidats.Add([y[0] + vector[1], y[1] - vector[0]]);
        // D 
        candidats.Add([y[0] - vector[1], y[1] + vector[0]]);

        return candidats;
    }
    public static void Solve()
    {
        string[] lines = File.ReadAllLines("Inputs/day03.txt");

        List<int[]> treesPositions = [];

        for (int i = 0; i < lines.Length; i++)
        {
            for (int j = 0; j < lines[i].Length; j++)
            {
                if (lines[i][j] == '#')
                {
                    treesPositions.Add([i, j]);
                }
            }
        }

        List<List<int[]>> descendingDiagonalsList = [];
        List<List<int[]>> ascendingDiagonalsList = [];

        for (int i = 0; i < treesPositions.Count - 1; i++)
        {
            var currentTree = treesPositions[i];

            for (int j = i + 1; j < treesPositions.Count; j++)
            {
                var diagonalTrees = new List<int[]>();
                {
                    var otherTree = treesPositions[j];
                    if (IsDiagonal([currentTree[0], currentTree[1]], [otherTree[0], otherTree[1]]))
                    {
                        diagonalTrees.Add(currentTree);
                        diagonalTrees.Add(otherTree);

                        if (IsDescendingDiagonal([currentTree[0], currentTree[1]], [otherTree[0], otherTree[1]]))
                        {
                            descendingDiagonalsList.Add(diagonalTrees);
                        }
                        else
                        {
                            ascendingDiagonalsList.Add(diagonalTrees);
                        }
                    }
                }
            }
        }

        var answer = 0;

        for (int i = 0; i < descendingDiagonalsList.Count; i++)
        {
            for (int j = 0; j < ascendingDiagonalsList.Count; j++)
            {
                {
                    if (IsSquare(descendingDiagonalsList[i], ascendingDiagonalsList[j]))
                    {
                        answer++;
                    }
                }
            }
        }

        Console.WriteLine($"Answer Task 1: {answer}");

        var answer2 = 0;

        HashSet<(int Row, int Column)> treesSet = [.. treesPositions.Select(tree => (tree[0], tree[1]))];

        // afficher un hashset
        // Console.WriteLine(string.Join(", ", treesSet));

        for (int i = 0; i < treesPositions.Count - 1; i++)
        {
            var currentTree = treesPositions[i];

            for (int j = i + 1; j < treesPositions.Count; j++)
            {

                var candidats = GetCandidats(currentTree, treesPositions[j]);

                for (int k = 0; k < 2; k++)
                {

                    if (treesSet.Contains((candidats[k][0], candidats[k][1])) && treesSet.Contains((candidats[k + 2][0], candidats[k + 2][1])))
                    {
                        answer2++;
                    }
                }
            }
        }


        Console.WriteLine($"Answer Task 2: {answer2 / 4}");
    }

}