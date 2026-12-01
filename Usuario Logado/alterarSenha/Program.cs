var builder = WebApplication.CreateBuilder(args);

// Habilita Controllers + Views (MVC)
builder.Services.AddControllersWithViews();

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();   // serve wwwroot (css/js)

app.UseRouting();
app.UseAuthorization();

// Rota padrão: abre direto a tela de mudar senha
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Conta}/{action=MudarSenha}/{id?}");

app.Run();
