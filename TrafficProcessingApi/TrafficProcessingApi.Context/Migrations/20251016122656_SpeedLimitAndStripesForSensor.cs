using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TrafficProcessingApi.Context.Migrations
{
    /// <inheritdoc />
    public partial class SpeedLimitAndStripesForSensor : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<decimal>(
                name: "SpeedLimit",
                table: "Sensor",
                type: "numeric",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<int>(
                name: "Stripes",
                table: "Sensor",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "SpeedLimit",
                table: "Sensor");

            migrationBuilder.DropColumn(
                name: "Stripes",
                table: "Sensor");
        }
    }
}
