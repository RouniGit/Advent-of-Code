using System.Runtime.CompilerServices;
using System.Security.Cryptography.X509Certificates;
using System.Text.Json;
namespace AoC2026.Days;

public class Day05 : IDay
{

    private static long Appends(long x, long y)
    {
        if ((x * 10 + y) <= 9999)
        { return x * 10 + y; }
        else return x;
    }
    private static long Multiply(long x, long y)
    {
        if (x * y <= 9999)
        { return x * y; }
        else return x;
    }

    private static long Divide(long x, long y)
    {
        return x / y;
    }

    private static long Replace(long x, long y, long z)
    {
        string xStr = x.ToString();
        string yStr = y.ToString();
        string zStr = z.ToString();

        string result = "";

        for (int i = 0; i < xStr.Length; i++)
        {
            if (xStr[i] == yStr[0])
            {
                result += zStr;
            }
            else
            {
                result += xStr[i];
            }
        }

        return long.Parse(result);
    }


    private static long GetOctal(long x)
    {
        if (Convert.ToInt64(Convert.ToString(x, 8)) <= 9999)
        {
            return Convert.ToInt64(Convert.ToString(x, 8));
        }
        else return x;
    }

    private static long Backspace(long x)
    {
        return x / 10;
    }

    private static HashSet<long> DoOperation(long baseNumber, string[] operations, HashSet<long> operands)
    {
        foreach (string operation in operations)
        {
            long x = baseNumber;

            if (operation.Contains('*'))
            {
                long y = long.Parse(operation.Split('*')[1]);
                operands.Add(Multiply(x, y));
            }
            else if (operation.Contains('/'))
            {
                long y = long.Parse(operation.Split('/')[1]);
                operands.Add(Divide(x, y));
            }
            else if (operation.Contains("->"))
            {
                string[] parts = operation.Split("->");
                long y = long.Parse(parts[0]);
                long z = long.Parse(parts[1]);
                operands.Add(Replace(x, y, z));
            }
            else if (operation.Contains("oct"))
            {
                operands.Add(GetOctal(x));
            }
            else if (operation.Contains("bksp"))
            {
                operands.Add(Backspace(x));
            }
            else
            {
                long y = long.Parse(operation);
                operands.Add(Appends(x, y));
            }
        }

        return operands;

    }
    public static void Solve()
    {
        string rawText = File.ReadAllText("Inputs/day05.txt");

        string[] input = [.. rawText
            .Replace("\r\n", "")
            .Replace("\n", "")
            .Split(' ', StringSplitOptions.RemoveEmptyEntries)
            .Select(s => s.Trim('[', ']'))];

        string[] operators = ["*", "/", "->", "oct", "bksp"];

        List<string> basesNumbers = [];

        for (long i = 0; i < input.Length; i++)
        {
            if (!operators.Any(op => input[i].Contains(op)))
            {
                basesNumbers.Add(input[i]);
            }
        }

        HashSet<long> currentStep = [0];
        HashSet<long> allResults = [0];

        for (int i = 0; i < 3; i++)
        {
            HashSet<long> nextStep = [];
            foreach (long number in currentStep)
            {
                DoOperation(number, input, nextStep);
            }

            allResults.UnionWith(nextStep);
            currentStep = nextStep;
        }

        long answer = allResults.Sum();

        Console.WriteLine($"Answer Task 1: {answer}");

        HashSet<long> currentStep2 = [0];
        HashSet<long> allResults2 = [0];

        for (int i = 0; i < 100; i++)
        {
            HashSet<long> nextStep2 = [];
            foreach (long number in currentStep2)
            {
                DoOperation(number, input, nextStep2);
            }

            allResults2.UnionWith(nextStep2);
            currentStep2 = nextStep2;
        }

        long answer2 = allResults2.Sum();

        Console.WriteLine($"Answer Task 2: {answer2}");
    }
}