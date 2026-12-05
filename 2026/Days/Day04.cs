using System.Text.Json;
namespace AoC2026.Days;

public class Day04 : IDay
{
    private static int GetInstructionsNumbers(string barcode, string instructions)
    {
        var printedBarcode = CreatePrintedBarcode(barcode, instructions);

        if (IsValidBarcode(barcode, printedBarcode))
        {
            return instructions.Length;
        }
        else
        {
            var newInstructions = barcode[0..(instructions.Length + 1)];
            return GetInstructionsNumbers(barcode, newInstructions);
        }
    }

    private static string CreatePrintedBarcode(string barcode, string instructions)
    {

        string instructionBarcode = instructions;

        for (int i = 0; i < instructions.Length; i++)
        {
            string character = instructions[i].ToString();

            for (int j = 0; j < ((barcode.Length + instructions.Length - 1) / instructions.Length); j++)
            {
                int barcodeIndex = i + j * instructions.Length;
                char barcodeCharacter = barcodeIndex < barcode.Length ? barcode[barcodeIndex] : '?';

                if (character == "?" && barcodeCharacter != '?')
                {
                    instructionBarcode = instructionBarcode.Remove(i, 1).Insert(i, barcodeCharacter.ToString());
                }
            }
        }

        return string.Concat(Enumerable.Repeat(instructionBarcode, (barcode.Length + instructions.Length - 1) / instructions.Length));
    }

    private static bool IsValidBarcode(string barcode, string printedBarcode)
    {
        for (int i = 0; i < barcode.Length; i++)
        {
            if (barcode[i] != printedBarcode[i] && barcode[i] != '?')
                return false;
        }
        return true;
    }

    public static void Solve()
    {
        string[] lines = File.ReadAllLines("Inputs/day04.txt");


        var answer = 0;

        for (int i = 0; i < lines.Length; i++)
        {
            var barcode = lines[i];

            var instructionsNumbers = GetInstructionsNumbers(barcode, barcode[0].ToString());

            answer += instructionsNumbers;

        }


        Console.WriteLine($"Answer Task 1: {answer}");

        var answer2 = 0;

        string rawText = File.ReadAllText("Inputs/day04.txt");

        string[] oneLine = [rawText.Replace("\r\n", "").Replace("\n", "")];


        for (int i = 0; i < oneLine.Length; i++)
        {
            var barcode = oneLine[i];

            var instructionsNumbers = GetInstructionsNumbers(barcode, barcode[0].ToString());

            answer2 += instructionsNumbers;

        }

        Console.WriteLine($"Answer Task 2: {answer2}");
    }

}