using System.Diagnostics;
using System.Reflection;
using AoC2026.Days;

string dayArg = args.Length > 0
    ? args[0].PadLeft(2, '0')
    : "";

var dayTypes = Assembly.GetExecutingAssembly().GetTypes()
    .Where(t => typeof(IDay).IsAssignableFrom(t) && !t.IsInterface)
    .OrderBy(t => t.Name)
    .ToList();

Type? targetDay = string.IsNullOrEmpty(dayArg)
    ? dayTypes.LastOrDefault()
    : dayTypes.FirstOrDefault(t => t.Name.Equals($"Day{dayArg}", StringComparison.OrdinalIgnoreCase));

if (targetDay == null)
{
    Console.WriteLine($"Jour introuvable (Day{dayArg}).");
    return;
}

Console.WriteLine($"--- Exécution de {targetDay.Name} ---");

long start = Stopwatch.GetTimestamp();
targetDay.GetMethod("Solve")?.Invoke(null, null);
TimeSpan elapsed = Stopwatch.GetElapsedTime(start);

Console.WriteLine($"--- Terminé en {elapsed.TotalMilliseconds:F3} ms ---");

// dotnet run #numéro (ex: dotnet run 01)