FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml ./
RUN mvn -B -q dependency:go-offline
COPY src ./src
RUN mvn -B -q test package
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
COPY --from=build /app/target/ledgerlite-1.0.0.jar /app/ledgerlite.jar
EXPOSE 8080
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75.0"
ENTRYPOINT ["java", "-jar", "/app/ledgerlite.jar"]
