var builder = DistributedApplication.CreateBuilder(args);

var api = builder.AddProject<Projects.SampleAppTest_Api>("api");

var web = builder.AddViteApp("web", "../SampleApp.Web", runScriptName: "start")
    .WithExternalHttpEndpoints()
    .WithEnvironment("API_URL", api.GetEndpoint("http"));

builder.Build().Run();
