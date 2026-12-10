# Use the SDK image to build the application
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app

# Copy the .csproj file from its actual location in the monorepo
COPY ["TechboxBackend/Techbox.API/Techbox.API.csproj", "./"]

# Restore dependencies
RUN dotnet restore "Techbox.API.csproj"

# Copy the rest of the API project files
COPY TechboxBackend/Techbox.API/ ./

# Publish the application
RUN dotnet publish "Techbox.API.csproj" -c Release -o /app/publish

# Build the runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

# Render/Heroku-style platforms often use the PORT environment variable.
# We'll set a default, but the platform can override it.
ENV ASPNETCORE_URLS=http://+:10000
EXPOSE 10000

ENTRYPOINT ["dotnet", "Techbox.API.dll"]