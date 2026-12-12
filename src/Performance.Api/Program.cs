var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
var records = Enumerable.Range(1, 100_000)
    .Select(id => new Product(id, $"Product-{id}", (id % 1000) / 10m))
    .ToArray();
var index = records.ToDictionary(p => p.Id);
app.MapGet("/health", () => Results.Ok(new { status = "ok", count = records.Length }));
app.MapGet("/baseline/{id:int}", (int id) =>
    records.FirstOrDefault(p => p.Id == id) is { } item ? Results.Ok(item) : Results.NotFound());
app.MapGet("/indexed/{id:int}", (int id) =>
    index.TryGetValue(id, out var item) ? Results.Ok(item) : Results.NotFound());
app.Run();
record Product(int Id, string Name, decimal Price);
