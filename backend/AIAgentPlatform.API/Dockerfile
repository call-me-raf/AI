FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 5000

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["AIAgentPlatform.API.csproj", "./"]
RUN dotnet restore "AIAgentPlatform.API.csproj"
COPY . .
RUN dotnet build "AIAgentPlatform.API.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "AIAgentPlatform.API.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENV ASPNETCORE_URLS=http://+:5000
ENTRYPOINT ["dotnet", "AIAgentPlatform.API.dll"]
