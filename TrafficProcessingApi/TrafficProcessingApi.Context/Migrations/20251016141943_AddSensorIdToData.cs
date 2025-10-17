using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.Context.Migrations
{
    /// <inheritdoc />
    public partial class AddSensorIdToData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "SensorId",
                table: "SensorData",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_SensorData_SensorId",
                table: "SensorData",
                column: "SensorId");

            migrationBuilder.AddForeignKey(
                name: "FK_SensorData_Sensor_SensorId",
                table: "SensorData",
                column: "SensorId",
                principalTable: "Sensor",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_SensorData_Sensor_SensorId",
                table: "SensorData");

            migrationBuilder.DropIndex(
                name: "IX_SensorData_SensorId",
                table: "SensorData");

            migrationBuilder.DropColumn(
                name: "SensorId",
                table: "SensorData");
        }
    }
}
